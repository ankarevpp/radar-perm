import os
import json
import re
from datetime import datetime, timezone
from telethon import TelegramClient
from telethon.sessions import StringSession
# Берем данные из секретов GitHub
api_id = int(os.environ.get('API_ID'))
api_hash = os.environ.get('API_HASH')
tg_session = os.environ.get('TG_SESSION')
# ЗАМЕНИ НА СВОЙ КАНАЛ (например, '@perm_radar')
CHANNEL = '@perm_bpla'
OUTPUT_FILE = 'messages.json'
# Подключаемся через сохраненную сессию (без прокси!)
client = TelegramClient(StringSession(tg_session), api_id, api_hash)
DISTRICTS = [
'индустриальный','свердловский','ленинский','мотовилихинский',
'орджоникидзевский','кировский','дзержинский',
'пермь','александровск','березники','гремячинск','губаха',
'добрянка','кизел','краснокамск','кудымкар','кунгур',
'лысьва','соликамск','чайковский','чусовой',
'верещагино','горнозаводск','красновишерск','нытва',
'оса','оханск','очер','усолье','чердынь','чермоз','чернушка'
]
def parse_message(text):
t = text.lower().replace('ё', 'е')
if any(w in t for w in ['савино','аэропорт']):
if any(w in t for w in ['отмен','снят','возобновл','открыт']): return {'danger_level':'airport_clear','count':0,'location':'airport','text':text.strip()}
if any(w in t for w in ['ограничен','закрыт','введен']): return {'danger_level':'airport','count':0,'location':'airport','text':text.strip()}
if 'отбой' in t:
loc = next((d for d in DISTRICTS if d in t), 'пермь')
return {'danger_level':'allclear','count':0,'location':loc,'text':text.strip()}
if not any(kw in t for kw in ['бпла','дрон','беспилотник','ракет','мвш','фиксация','сбит','сбитие','перехват','опасность','внимание']): return None
if any(w in t for w in ['сбит','сбитие','перехват','уничтожен']): dl = 'shotdown'
elif any(w in t for w in ['опасность','ракет','удар']): dl = 'danger'
elif any(w in t for w in ['внимание','фиксац','бпла','дрон','мвш']): dl = 'attention'
else: return None
m = re.search(r'(\d+)\s*(бпла|дрон|беспилотник|ракет)', t)
count = int(m.group(1)) if m else 1
loc = next((d for d in DISTRICTS if d in t), None)
if not loc: return None
return {'danger_level':dl,'count':count,'location':loc,'text':text.strip()}
async def main():
records = []
async for msg in client.iter_messages(CHANNEL, limit=100):
if not msg.text: continue
p = parse_message(msg.text)
if not p: continue
p['date'] = msg.date.astimezone(timezone.utc).isoformat()
p['id'] = msg.id
records.append(p)
now = datetime.now(timezone.utc)
fresh = [r for r in records if (now - datetime.fromisoformat(r['date'])).total_seconds() < 86400]
with open(OUTPUT_FILE,'w',encoding='utf-8') as f: json.dump(fresh, f, ensure_ascii=False, indent=2)
print(f'Записано {len(fresh)} записей')
with client:
client.loop.run_until_complete(main())
