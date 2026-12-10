# Tawtheeq · توثيق

Prove that a file hasn't changed by a single pixel, and that both parties agreed to it, without ever uploading the file.

> Tawtheeq prouve qu'un fichier n'a pas changé d'un seul pixel, et que les deux parties étaient d'accord, sans jamais envoyer le fichier.
>
> توثيق يثبت أن الملف لم يتغير ولو ببكسل واحد، وأن الطرفين وافقا عليه، دون رفع الملف.

Built at Supabase Builder Day Nouakchott, 10 Dec 2026.

## How it works

1. **Seal**: the phone computes the file's SHA-256 fingerprint (Web Crypto). Only the 64 characters go to the database, never the file.
2. **Share**: you get a code `TWQ-XXXX` and a link with a secret token. The other person opens it, picks the same file, and confirms.
3. **Lock**: once both fingerprints match, the deal is **LOCKED**. A Postgres trigger refuses any edit or delete, even from the admin.
4. **Verify**: anyone can drop a file plus the code: **INTACT** (green) or **MODIFIÉ** (red), with the differing characters highlighted.

Every seal is chained to the previous one (`prev_hash` → `chain_hash`); `verify_chain()` detects any rewritten row.

## Stack

| Piece | Role |
|---|---|
| `app/index.html` | The whole app: one static HTML file, no framework, no build step to run it |
| `supabase/schema.sql` | Tables, RLS, triggers, hash chain, and the RPCs (`create_deal`, `join_deal`, `confirm_deal`, `verify_hash`, `get_stats`, `recent_activity`, `verify_chain`) |
| `supabase/functions/katib-draft` | Al-Kātib: Edge Function that turns a messy deal message into a clear FR/AR agreement (Groq), with a built-in fallback |
| `prototype/tawtheeq.html` | The design source |
| `tools/build_app.py` | Builds `app/index.html` from the design and wires the Supabase calls |

The browser only holds the Supabase **publishable** key and can only read. Every write goes through the checked RPC functions.

## Routes

- `/` home: seal a file or text
- `?code=TWQ-XXXX&t=<secret>` the other person's confirm screen
- `?verify=TWQ-XXXX` verify (plus `#s=<salt>&p=<text>` for a Pronostic proof link)
- `#table` the live wall for the Tamper Challenge

## Run locally

```sh
cd app && python3 -m http.server 8000
# open http://localhost:8000
```

## Set up your own backend

1. Create a Supabase project and run `supabase/schema.sql` in the SQL editor.
2. Deploy `supabase/functions/katib-draft` with `verify_jwt = false`, and set the secrets `GROQ_API_KEY` and `GROQ_MODEL`.
3. Put your project URL and publishable key at the top of `tools/build_app.py`, then run `python3 tools/build_app.py`.

`supabase/demo.sql` has the queries for a live demo (editing a locked deal fails, deletes fail, `verify_chain()`).
