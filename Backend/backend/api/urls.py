from django.urls import path
from .views import StateList, DistrictList

urlpatterns = [
    path('states/', StateList.as_view(), name='state-list'),
    path('districts/', DistrictList.as_view(), name='district-list'),
]
