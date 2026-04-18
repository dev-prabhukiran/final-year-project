import asyncio
import websockets
import json

async def test():
    uri = "ws://localhost:8000/ws/asr"

    async with websockets.connect(uri) as websocket:
        print("Connected")

        await websocket.send(json.dumps({"event": "start"}))

        with open("sample.wav", "rb") as f:
            data = f.read()
            await websocket.send(data)

        await websocket.send(json.dumps({"event": "end"}))

        while True:
            try:
                message = await websocket.recv()
                print("Received:", message)
            except:
                break

asyncio.run(test())