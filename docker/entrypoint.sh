#!/bin/sh
set -e

echo "Waiting for database..."
i=0
until node -e "const{PrismaClient}=require('@prisma/client');const p=new PrismaClient();p.\$connect().then(()=>p.\$disconnect()).catch(()=>process.exit(1))" ; do
  i=$((i + 1))
  if [ "$i" -ge 40 ]; then
    echo "Database not ready after 40s"
    exit 1
  fi
  echo "  retry $i..."
  sleep 1
done

echo "Applying schema..."
npx prisma db push --skip-generate

if [ "${RUN_SEED:-true}" = "true" ]; then
  echo "Seeding admin user..."
  if ! npx tsx prisma/seed.ts; then
    echo "Seed warning: skipped"
  fi
fi

echo "Starting Next.js..."
exec npx next start -H 0.0.0.0 -p "${PORT:-3000}"
