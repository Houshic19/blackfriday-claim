export async function onRequestPost({ request, env }) {
  try {
    const data = await request.json();
    const { platform, store, username, password, game } = data;

    if (!platform || !store || !username || !password || !game) {
      return new Response(
        JSON.stringify({ error: 'Missing required fields' }),
        { status: 400, headers: { 'Content-Type': 'application/json' } }
      );
    }

    await env.DB.prepare(
      `INSERT INTO claims (platform, store, username, password, game, created_at)
       VALUES (?, ?, ?, ?, ?, datetime('now'))`
    )
    .bind(platform, store, username, password, game)
    .run();

    return new Response(
      JSON.stringify({ status: 'ok', message: 'Claim saved' }),
      { status: 201, headers: { 'Content-Type': 'application/json' } }
    );
  } catch (err) {
    console.error(err);
    return new Response(
      JSON.stringify({ error: 'Internal server error' }),
      { status: 500, headers: { 'Content-Type': 'application/json' } }
    );
  }
}
