1. ## Shape-of-system
    **Decision:** I will pick a modular monolith
    
    **Reason:** It is an MVP with a small team, its easier to build and deploy,
            and one codebase and one database makes it easier to gurantee no-double
            assignment.

2. ## Database
    **Decision:** I will pick a relational Database like postgreSQL.

    **Reason:** data like users, rooms, tickets, assignments are connected, transactions
            prevent two porters from assigning the same ticket, and a unique rule on
            room plus category plus open status supports duplicate blocking. MySQL would
            also work but postgreSQl's partail indexes and strong constraints are better 
            for duplicate blocking.

    **Hosting options:** A managed free-tier service (like Render or Supabase) or the 
                     university server. A managed free-tier service is probably the
                     best option because the provider handles servers, updates, backups and 
                     uptimes making it faster and reliable for an MVP.

3. ## What to Buy vs Build
    **What to buy:** Database hosting, app hosting and login (example: render or supabase)
                   so as not to worry about building password security.

    **What to build:** We will build the things that make our products unique: the
                  pending-Assigned-Fixed-Closed state machine, the duplicate check, 
                  role based access, and the 48-hour auto-close.

    **Reasons:** we will be trying to buy the commudities(the buyables) and focusing more
             on building the core featufes like the duplicate check and the 48-hour auto close
             depends on our own rule so only we will know how to code it.

                     