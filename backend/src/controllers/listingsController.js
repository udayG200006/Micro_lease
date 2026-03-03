import { mockListings } from '../data/mockListings.js';

export function getListings(_req, res) {
  res.json({
    success: true,
    count: mockListings.length,
    data: mockListings
  });
}
