from django.urls import path
from rest_framework_simplejwt.views import TokenObtainPairView
from .views import dashboard
urlpatterns = [
    path('login/', TokenObtainPairView.as_view(), name='login'),
    path('dashboard/', dashboard, name='dashboard'),
]
