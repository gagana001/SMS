from django.contrib import admin
from django.urls import path, include
from django.conf import settings
from django.conf.urls.static import static
from django.views.generic import RedirectView
from rest_framework_simplejwt.views import (
    TokenRefreshView
)
from api.token_views import CustomTokenView

urlpatterns = [
    path('admin/', admin.site.urls),
    path('students/', include('students.urls')),
    path('accounts/', include('accounts.urls')),
    path('api/', include ('api.urls')),
    path('',RedirectView.as_view(url='/students/',permanent=True)),
    path(
    'api/token/',
    CustomTokenView.as_view(),
    name='token_obtain_pair'
),
path(
    'api/token/refresh/',
    TokenRefreshView.as_view(),
    name='token_refresh'
),
]

if settings.DEBUG:
    urlpatterns += static(settings.MEDIA_URL, document_root=settings.MEDIA_ROOT)