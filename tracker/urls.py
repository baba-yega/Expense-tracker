from django.urls import path
from . import views

urlpatterns = [
    path('', views.index, name='index'),
    path('api/expenses/', views.api_expenses, name='api_expenses'),
    path('api/expenses/add/', views.add_expense, name='add_expense'),
    path('api/expenses/delete/<int:expense_id>/', views.delete_expense, name='delete_expense'),
]
