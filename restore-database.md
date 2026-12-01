# Database Recovery Guide

Your Neon PostgreSQL database is experiencing connectivity issues ("Control plane request failed"). Here are your options to restore your data:

## Option 1: Direct Database Access (Recommended)

1. **Check Neon Dashboard**
   - Go to https://neon.tech/
   - Log into your Neon console
   - Check if your database is active and healthy
   - Look for any service outages or maintenance notifications

2. **Verify Connection String**
   - Your current DATABASE_URL should be active
   - Try connecting from Neon's SQL Editor in their dashboard

3. **Export Your Data (if accessible)**
   - From Neon dashboard, use the SQL Editor to run:
   ```sql
   SELECT json_agg(row_to_json(courses)) FROM courses;
   SELECT json_agg(row_to_json(projects)) FROM projects;
   ```

## Option 2: Force Database Recreation

If your database is corrupted or inaccessible, run this in your terminal:

```bash
# Generate new migration
npx drizzle-kit generate

# Push schema (may take several attempts)
npx drizzle-kit push --force
```

## Option 3: Manual Data Entry

Since your app is working at /admin, you can:

1. Visit http://localhost:5000/admin
2. Use the "Data Recovery" tab
3. Either manually enter courses or use bulk JSON import

## Option 4: Contact Neon Support

If the database service is down:
- Contact Neon support at support@neon.tech
- Reference error: "Control plane request failed"
- Ask about database recovery options

## Your Current Status

- Application is running successfully
- API endpoints are functional
- Database connectivity is the only issue
- All your course data should still exist in the Neon database once connectivity is restored

## Next Steps

1. Check Neon dashboard first
2. If database is accessible, export your data
3. If not accessible, try the manual restoration via /admin
4. Contact Neon support if needed

Your data is likely safe - this appears to be a temporary connectivity issue with Neon's service.