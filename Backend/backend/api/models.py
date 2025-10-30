from django.db import models
# from api.models import State, District


class State(models.Model):
    name = models.CharField(max_length=100)

    def __str__(self):
        return self.name


class District(models.Model):
    state = models.ForeignKey(State, on_delete=models.CASCADE)
    name = models.CharField(max_length=100)

    def __str__(self):
        return self.name


class Performance(models.Model):
    district = models.ForeignKey(District, on_delete=models.CASCADE)
    month = models.CharField(max_length=20)
    year = models.IntegerField()
    households_worked = models.IntegerField()
    total_wages_paid = models.DecimalField(max_digits=10, decimal_places=2)

    def __str__(self):
        return f"{self.district.name} - {self.month} {self.year}"
