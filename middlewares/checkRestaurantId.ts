import { type Request, type Response, type NextFunction } from "express";
import { initializeRedisClient } from "../utils/client.js";
import { errorResponse } from "../utils/responses.js";
import { restaurantKeyById } from "../utils/keys.js";

export const checkRestaurantExists = async (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  const { restaurantId } = req.params;

  if (!restaurantId) {
    return errorResponse(res, 400, "Restaurant ID is required");
  }

  try {
    const client = await initializeRedisClient();
    const restaurantKey = restaurantKeyById(restaurantId);
    const exists = await client.exists(restaurantKey);

    if (!exists) {
      return errorResponse(res, 404, "Restaurant not found");
    }
    next();
  } catch (error) {
    return errorResponse(res, 404, "Restaurant not found");
  }
};
