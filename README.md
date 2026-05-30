# Expense Tracker

A personal expense tracking web app built with Django and vanilla JavaScript. No React, no fancy frontend framework — just Django serving templates, a bit of CSS, and some plain JS to make things interactive without full page reloads.

I wanted to build something actually useful while learning Django properly. Expense tracking felt like a good fit because it covers models, views, URL routing, static files, templates, and a bit of AJAX — all in one project.

---

## What it does

- Add expenses with a title, amount, date, category, and optional note
- See all your expenses listed, newest first
- Delete expenses you no longer need
- View a breakdown of spending by category
- Running total updates live when you add a new expense (no page reload)
- Django admin panel to manage everything if needed

---

## Tech Stack

- **Django 5** — backend framework, ORM, templating
- **SQLite** — database (zero config, works out of the box)
- **Vanilla JavaScript** — handles add/delete without full page reloads
- **Plain CSS** — custom styles, no frameworks

---

## Getting Started

**1. Clone the repo**

```bash
git clone https://github.com/yourusername/expense-tracker.git
cd expense-tracker
```

**2. Set up a virtual environment**

```bash
python -m venv venv
source venv/bin/activate  # On Windows: venv\Scripts\activate
pip install -r requirements.txt
```

**3. Run migrations**

```bash
python manage.py migrate
```

**4. (Optional) Create a superuser for the admin panel**

```bash
python manage.py createsuperuser
```

**5. Start the development server**

```bash
python manage.py runserver
```

Visit `http://127.0.0.1:8000` to use the app.
Admin panel is at `http://127.0.0.1:8000/admin`

---

## Project Structure

```
expense-tracker/
├── expense_tracker/         # Django project config
│   ├── settings.py
│   ├── urls.py
│   └── wsgi.py
├── tracker/                 # Main app
│   ├── models.py            # Expense and Category models
│   ├── views.py             # Page and API views
│   ├── urls.py              # URL patterns
│   ├── admin.py             # Admin registration
│   ├── templates/
│   │   └── tracker/
│   │       └── index.html   # Main template
│   └── static/
│       └── tracker/
│           ├── css/style.css
│           └── js/main.js   # Frontend logic
├── manage.py
├── requirements.txt
└── README.md
```

---

## API Endpoints

The app also exposes a simple JSON API if you want to build on top of it:

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/expenses/` | Get all expenses + total |
| POST | `/api/expenses/add/` | Add a new expense |
| DELETE | `/api/expenses/delete/<id>/` | Delete an expense |

### Example — Add an expense via curl

```bash
curl -X POST http://127.0.0.1:8000/api/expenses/add/ \
  -H "Content-Type: application/json" \
  -d '{"title": "Lunch", "amount": 12.50, "date": "2024-11-10", "category": "Food"}'
```

---

## What I'd add next

- User authentication so multiple people can have their own expense lists
- Monthly summaries and charts (Chart.js would be a clean fit here)
- CSV export for your records
- Budget limits per category with warnings when you're close
- Recurring expenses

---

## License

MIT
