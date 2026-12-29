
FROM mcr.microsoft.com/dotnet/sdk:10.0 AS build
WORKDIR /src

COPY ["AuditTracker.csproj", "./"]
RUN dotnet restore "AuditTracker.csproj"

COPY . .
RUN dotnet publish "AuditTracker.csproj" -c Release -o /app/publish /p:UseAppHost=false

FROM mcr.microsoft.com/dotnet/aspnet:10.0 AS final
WORKDIR /app

COPY --from=build /app/publish .

ENV ASPNETCORE_HTTP_PORTS=8080
ENV ConnectionStrings__DefaultConnection="Data Source=/data/connect.db"
RUN mkdir -p /data && chown $APP_UID:$APP_UID /data
VOLUME ["/data"]
USER $APP_UID
EXPOSE 8080

ENTRYPOINT ["dotnet", "AuditTracker.dll"]
