import { $, api } from './common.js';
const s = await api('shop');
$('shop').textContent = s.name;
if (s.contact) $('contact').textContent = s.contact;
