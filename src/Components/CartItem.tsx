import React from "react";
import { MdDeleteSweep } from 'react-icons/md';
import { useShoppingCart } from "../Context/Shoppingcart";
import { items } from "../Data/Item";
import { Button, Stack } from "react-bootstrap";

type CartItemProps = {
  id: number;
  quantity: number;
};

export const CartItem = ({ id, quantity }: CartItemProps) => {
  const { removeFromCart }: any = useShoppingCart();

  const item = items.find((i) => i.id === id)

  if (item == null) return null;

  return (
    <>
      <Stack
        direction="horizontal"
        gap={2}
        className="d-flex align-items-center">
        <img
          src={item.imgUrl}
          style={{
            width: "125px",
            height: "75px",
            objectFit: "cover",
            paddingBottom: "10px",
          }}
          alt=""
        />
        <div className="me-auto">
          <div>
            {item.name}
            {quantity > 1 &&  (
              <span className="text-muted" style={{ marginLeft:"20px",fontSize: "1rem" }} >
                {quantity} items
              </span>
            )}
          </div>
          <div className="text-muted" style={{ fontSize: "1rem" }}>
            {item.price}
          </div>
        </div>
        <Button
          variant="outline-danger"
          size="sm"
          onClick={() => removeFromCart(item.id)}
          >
          <MdDeleteSweep/>
        </Button>
      </Stack>
    </>
  );
};
