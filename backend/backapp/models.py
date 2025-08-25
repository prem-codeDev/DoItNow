from django.db import models

# Create your models here.


class taskList(models.Model) :
      STATUS_CHOICES = [
          ('pending','pending'),
          ('completed','completed')
      ]
      title = models.CharField(max_length=50)
      description = models.CharField(blank=True)
      status = models.CharField(max_length=20,choices = STATUS_CHOICES,default='pending')

      def __str__(self):
            return self.title
