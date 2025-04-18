## ✅ Simplified Branch Naming Structure

### 🔧 Fixed Structure:

agent-layer/
backend/
database/
devops/
docs/
frontend/

```
[layer-name]/[type]/[short-description]

```

- **layer-name**: One of the repo folders (`frontend`, `backend`, `agent-layer`, `docs`, `database`, etc .)
- **type**: Nature of the change:
    - `feat` – New feature
    - `fix` – Bug fix
    - `chore` – Setup/infra, no user impact
    - `docs` – Documentation changes
    - `db` – Database-related (optional type if separate from backend)
- **short-description**: Human-friendly summary (hyphenated, no spaces)

---

### 💡 Examples

| Branch | Purpose |
| --- | --- |
| `frontend/feat/navbar-toggle` | Add new UI toggle |
| `backend/fix/login-timeout` | Fix login issue |
| `devops/chore/update-docker` | Dockerfile or CI update |
| `database/db/add-user-table` | New migration or schema change |
| `docs/docs/add-api-guide` | Add or change documentation |
| `agent-layer/feat/portfolio-queries` | Now you can qeury infos from the portfolio with natural language |

---

### 🧱 Your Directory Structure (Fixed Base)

```
README.md
agent-layer/
backend/
database/
devops/
docs/
frontend/

```

So you’d always start your branch with **one of these**:

```
frontend/
backend/
database/
devops/
docs/
agent-layer/

```

---

## ✅ Commit Message Convention (Simple + Aligned)

Use:

```
(optionally)[type]: [short, clear message]

```

Examples:

```
feat: add navbar toggle
fix: resolve login timeout bug
db: add user table migration
docs: update README with setup steps
```

You **don’t** need to repeat the layer here — the branch already shows the scope.

---

### 🔄 Summary of What's Fixed vs. Changeable

| Element | Fixed | Changeable |
| --- | --- | --- |
| `layer-name/` | `frontend`, `backend`, etc. | — |
| `type/` | `feat`, `fix`, `chore`, etc. | — |
| `description` | — | Short explanation (`signup-form`, `api-error`) |

---

### ✅ Example in Action

Let’s say someone is working on a bug in the login logic in the backend:

- **Branch:** `backend/fix/login-token-expiry`
- **Commit:** `fix: correct token expiration logic`
- **PR Title:** `Fix login token expiry issue in backend`

Clear. Contextual. Simple.

---