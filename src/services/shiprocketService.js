const { getToken } = require('./shiprocketAuth');
const { WAREHOUSE_PINCODE } = require('../config/env');

const SR_BASE = 'https://apiv2.shiprocket.in/v1/external';

async function checkServiceability(deliveryPincode, weight = 0.5, cod = 0) {
  const token = await getToken();

  const params = new URLSearchParams({
    pickup_postcode: WAREHOUSE_PINCODE,
    delivery_postcode: deliveryPincode,
    weight: weight.toString(),
    cod: cod.toString(),
  });

  const res = await fetch(`${SR_BASE}/courier/serviceability/?${params}`, {
    headers: { Authorization: `Bearer ${token}` },
  });

  if (!res.ok) {
    throw new Error(`Shiprocket serviceability API failed: ${res.status}`);
  }

  const data = await res.json();

  // data.data.available_courier_companies is sorted by recommendation
  const couriers = data?.data?.available_courier_companies || [];

  if (couriers.length === 0) {
    return { serviceable: false };
  }

  // Pick the recommended (first) courier
  const best = couriers[0];

  return {
    serviceable: true,
    courier: best.courier_name,
    etd: best.etd,              // e.g. "2025-07-03 23:00:00"
    estimatedDays: best.estimated_delivery_days,
    allCouriers: couriers.map((c) => ({
      name: c.courier_name,
      etd: c.etd,
      days: c.estimated_delivery_days,
      rating: c.rating,
    })),
  };
}

module.exports = { checkServiceability };