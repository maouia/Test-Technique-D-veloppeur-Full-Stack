# Business decisions

## 1. Company vs individual fields

Both company and individual clients share `email`, `phone`, and `notes`.
Company-specific fields are `companyName`, `companyRegistrationNumber`, and `contactPersonName`.
Individual-specific fields are `firstName` and `lastName`.
A single `Client` table with a type enum avoids separate tables for each type without losing clarity.
When a client is saved, fields from the other client type are cleared so records stay consistent. For example, a company client should not keep `firstName` and `lastName`, and an individual client should not keep `companyName`.

## 2. Problematic opportunities

An opportunity is problematic if it is overdue or stagnant:
- Overdue: expected close date is before today and stage is not WON or LOST.
- Stagnant: stage has not changed for 14 days or more and stage is not WON or LOST.
WON and LOST stages are excluded because closed deals no longer need attention.
The status is computed from dates rather than stored, so it always reflects the current date.
`lastStageChangeAt` is stored because the stagnation rule depends on when the stage last changed.

## 3. Pipeline recap indicator

The useful pipeline indicator is total value of open opportunities and a count per stage.
Open stages are LEAD, QUALIFIED, PROPOSAL, and NEGOTIATION.
WON and LOST are excluded because they are no longer open pipeline.
This gives a quick overview of how much value is in each stage and where deals are stuck.

## 4. Client management scope

The original brief only requires CRUD for opportunities, but in practice the team also needs to create and edit clients because opportunities depend on them.
For that reason, the application includes client list, create, and edit flows.
Client delete is intentionally not included because opportunities reference clients and deleting them would add avoidable edge cases for this scope.

## 5. Local run and test flow

The main way to run the project is Docker Compose:

```bash
docker compose up --build
```

After startup, the main URLs to check are:
- Frontend: `http://localhost:3001`
- API: `http://localhost:3000`

The manual verification flow is:
- open `http://localhost:3001`
- check the opportunities list and pipeline summary
- create or edit a client at `/clients`
- create or edit an opportunity at `/opportunities`
- optionally check the API directly at `http://localhost:3000/opportunities`, `http://localhost:3000/clients`, and `http://localhost:3000/pipeline/summary`
