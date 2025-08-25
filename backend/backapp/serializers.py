from rest_framework import serializers
from .models import taskList

class taskSerializer(serializers.ModelSerializer):
    class Meta:
        model = taskList
        fields = ['id' ,'title','status']
