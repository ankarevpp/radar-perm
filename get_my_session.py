from telethon import TelegramClient
from telethon.sessions import StringSession

API_ID = 35404435
API_HASH = '7631e9f631e05a39964c804713f220b'

with TelegramClient(StringSession(), API_ID, API_HASH) as client:
    print("\n\n=== СКОПИРУЙ СТРОКУ НИЖЕ ===\n")
    print(client.session.save())
    print("\n=============================\n")
