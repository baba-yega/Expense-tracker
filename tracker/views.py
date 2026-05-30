import json
from django.shortcuts import render, get_object_or_404, redirect
from django.http import JsonResponse
from django.views.decorators.http import require_http_methods
from django.views.decorators.csrf import csrf_exempt
from django.db.models import Sum
from .models import Expense, Category


def index(request):
    expenses = Expense.objects.select_related('category').all()
    categories = Category.objects.all()

    total = expenses.aggregate(Sum('amount'))['amount__sum'] or 0
    by_category = (
        expenses.values('category__name')
        .annotate(total=Sum('amount'))
        .order_by('-total')
    )

    context = {
        'expenses': expenses,
        'categories': categories,
        'total': total,
        'by_category': list(by_category),
    }
    return render(request, 'tracker/index.html', context)


@csrf_exempt
@require_http_methods(["POST"])
def add_expense(request):
    try:
        data = json.loads(request.body)
        title = data.get('title', '').strip()
        amount = data.get('amount')
        date = data.get('date')
        note = data.get('note', '')
        category_name = data.get('category', '').strip()

        if not title or not amount or not date:
            return JsonResponse({'error': 'title, amount, and date are required.'}, status=400)

        category = None
        if category_name:
            category, _ = Category.objects.get_or_create(name=category_name)

        expense = Expense.objects.create(
            title=title,
            amount=amount,
            date=date,
            note=note,
            category=category,
        )

        return JsonResponse({
            'id': expense.id,
            'title': expense.title,
            'amount': str(expense.amount),
            'date': str(expense.date),
            'note': expense.note,
            'category': expense.category.name if expense.category else None,
        }, status=201)

    except Exception as e:
        return JsonResponse({'error': str(e)}, status=500)


@csrf_exempt
@require_http_methods(["DELETE"])
def delete_expense(request, expense_id):
    expense = get_object_or_404(Expense, id=expense_id)
    expense.delete()
    return JsonResponse({'message': 'Expense deleted.'})


def api_expenses(request):
    expenses = Expense.objects.select_related('category').all()
    data = [
        {
            'id': e.id,
            'title': e.title,
            'amount': str(e.amount),
            'date': str(e.date),
            'note': e.note,
            'category': e.category.name if e.category else 'Uncategorized',
        }
        for e in expenses
    ]
    total = expenses.aggregate(Sum('amount'))['amount__sum'] or 0
    return JsonResponse({'expenses': data, 'total': str(total)})
