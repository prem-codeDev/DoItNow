from django.urls import path
from .import views

urlpatterns = [
    path('tasklist/',views.taskAPI.as_view()),
    path('tasklist/<int:pk>/',views.taskpkAPI.as_view()),
]
