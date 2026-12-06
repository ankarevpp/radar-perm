const DISTRICTS = {
  'индустриальный':    { lat: 58.0600, lng: 56.3000, name: 'Индустриальный район',    type: 'district' },
  'свердловский':      { lat: 58.0000, lng: 56.3000, name: 'Свердловский район',      type: 'district' },
  'ленинский':         { lat: 58.0100, lng: 56.2300, name: 'Ленинский район',         type: 'district' },
  'мотовилихинский':   { lat: 58.0300, lng: 56.2800, name: 'Мотовилихинский район',   type: 'district' },
  'орджоникидзевский': { lat: 58.0800, lng: 56.3300, name: 'Орджоникидзевский район', type: 'district' },
  'кировский':         { lat: 58.0000, lng: 56.1500, name: 'Кировский район',         type: 'district' },
  'дзержинский':       { lat: 58.0300, lng: 56.1800, name: 'Дзержинский район',       type: 'district' },

  'пермь':             { lat: 58.0100, lng: 56.2500, name: 'Пермь',             type: 'city' },
  'александровск':     { lat: 59.1633, lng: 57.5717, name: 'Александровск',     type: 'city' },
  'березники':         { lat: 59.4000, lng: 56.8000, name: 'Березники',         type: 'city' },
  'гремячинск':        { lat: 58.5583, lng: 57.8517, name: 'Гремячинск',        type: 'city' },
  'добрянка':          { lat: 58.4650, lng: 56.4150, name: 'Добрянка',          type: 'city' },
  
  'губаха':            { lat: 58.8800, lng: 57.6000, name: 'Губаха',            type: 'city' },
  'кизел':             { lat: 59.0517, lng: 57.6533, name: 'Кизел',             type: 'city' },
  'краснокамск':       { lat: 58.0800, lng: 55.7600, name: 'Краснокамск',       type: 'city' },
  'кудымкар':          { lat: 59.0200, lng: 54.6600, name: 'Кудымкар',          type: 'city' },
  'кунгур':            { lat: 57.4300, lng: 56.9400, name: 'Кунгур',            type: 'city' },
  'лысьва':            { lat: 58.1000, lng: 57.8000, name: 'Лысьва',            type: 'city' },
  'соликамск':         { lat: 59.6300, lng: 56.7700, name: 'Соликамск',         type: 'city' },
  'чайковский':        { lat: 56.7700, lng: 54.1100, name: 'Чайковский',        type: 'city' },
  'чусовой':           { lat: 58.2900, lng: 57.8100, name: 'Чусовой',           type: 'city' },

  'верещагино':        { lat: 58.0800, lng: 54.6500, name: 'Верещагино',        type: 'city' },
  'горнозаводск':      { lat: 58.3667, lng: 58.3167, name: 'Горнозаводск',      type: 'city' },
  'красновишерск':     { lat: 60.4000, lng: 57.0833, name: 'Красновишерск',     type: 'city' },
  'нытва':             { lat: 57.9333, lng: 55.3333, name: 'Нытва',             type: 'city' },
  'оса':               { lat: 57.2833, lng: 55.4500, name: 'Оса',               type: 'city' },
  'оханск':            { lat: 57.7167, lng: 55.3833, name: 'Оханск',            type: 'city' },
  'очер':              { lat: 57.8833, lng: 54.7167, name: 'Очёр',              type: 'city' },
  'усолье':            { lat: 59.4167, lng: 56.6833, name: 'Усолье',            type: 'city' },
  'чердынь':           { lat: 60.4000, lng: 56.4833, name: 'Чердынь',           type: 'city' },
  'чермоз':            { lat: 58.7500, lng: 56.6333, name: 'Чермоз',            type: 'city' },
  'чернушка':          { lat: 56.5000, lng: 56.0667, name: 'Чернушка',          type: 'city' }
};

const AIRPORT = { lat: 57.9146, lng: 56.0211, name: 'Аэропорт «Большое Савино»' };

const DANGER_LEVELS = {
  allclear:      { level: 0, color: '#2ecc71', label: 'Отбой опасности' },
  attention:     { level: 1, color: '#f1c40f', label: 'Внимание' },
  danger:        { level: 2, color: '#e74c3c', label: 'Опасность' },
  shotdown:      { level: 3, color: '#ff0000', label: 'Сбитие' },
  airport:       { level: 4, color: '#ff0000', label: 'Ограничение полётов' },
  airport_clear: { level: 0, color: '#2ecc71', label: 'Ограничения сняты' }
};
