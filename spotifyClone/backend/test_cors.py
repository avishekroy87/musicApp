async def test_cors_allows_dev_tunnel_origin(client):
    res = await client.options(
        "/songs",
        headers={
            "Origin": "https://8lm3pp84-5173.inc1.devtunnels.ms",
            "Access-Control-Request-Method": "GET",
            "Access-Control-Request-Headers": "content-type",
        },
    )

    assert res.status_code == 200
    assert res.headers.get("access-control-allow-origin") == "https://8lm3pp84-5173.inc1.devtunnels.ms"
