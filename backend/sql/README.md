# 🧑‍🏫 Setup Guide: Dashboard Presentation

Follow these steps to prepare the data for the dashboard demo:

---

## 1. Enter the PostgreSQL Docker container

```bash
docker exec -it <containerId> bash
```

> Replace `<containerId>` with your actual PostgreSQL container ID or name (e.g., `my_postgres`).

---

## 2. Connect to the `fintech` database

```bash
psql -U postgres -d fintech
```

---

## 3. Get your user ID from the database

```sql
SELECT * FROM "user";
```

> Find your Keycloak-linked user and **copy your user ID** from the result.

---

## 4. Modify the mock script

Replace all occurrences of user ID `1` in the mock script with **your actual user ID** (copied in the previous step).

---

## 5. Run the mock script

Paste the updated mock script into the `psql` terminal and execute it.

---

✅ You're now ready to present the dashboard!
