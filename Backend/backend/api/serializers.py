from rest_framework import serializers
from .models import State, District, Performance

class StateSerializer(serializers.ModelSerializer):
    class Meta:
        model = State
        fields = '__all__'

class DistrictSerializer(serializers.ModelSerializer):
    class Meta:
        model = District
        fields = '__all__'

class PerformanceSerializer(serializers.ModelSerializer):
    district_name = serializers.CharField(source='district.name', read_only=True)
    state_name = serializers.CharField(source='district.state.name', read_only=True)

    class Meta:
        model = Performance
        fields = ['id', 'district', 'district_name', 'state_name', 'month', 'year', 'households_worked', 'total_wages_paid']
