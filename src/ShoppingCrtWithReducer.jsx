
import React, { useReducer } from 'react';

const initialState = {
    items: [],
    // {id, name, price, quantity}
    totalAmount: 0,
    totalItems: 0,
};

const reducer = (state, action) => {
    console.log("Action dispatched:", action)
    switch (action.type) {
        case "ADD_ITEM": {
            const existingItemIndex = state.items.findIndex(
                (item) => item.id === action.payload.id
            );

            let updateItems;

            if (existingItemIndex >= 0) {
                updateItems = [...state.items];

                updateItems[existingItemIndex] = {
                    ...updateItems[existingItemIndex],
                    quantity: updateItems[existingItemIndex].quantity + 1,
                };
            } else {
                updateItems = [
                    ...state.items,
                    {
                        ...action.payload,
                        quantity: 1,
                    },
                ];
            }

            return {
                ...state,
                items: updateItems,

                totalAmount: updateItems.reduce(
                    (total, item) => total + item.price * item.quantity,
                    0
                ),

                totalItems: updateItems.reduce(
                    (total, item) => total + item.quantity,
                    0
                ),
            };
        }

        case "REMOVE_ITEM": {
            const filteredItems = state.items.filter(
                (item) => item.id !== action.payload.id
            );
            return{
                ...state,
                items: filteredItems,
                totalAmount: filteredItems.reduce(
                    (total, item) => total + item.price * item.quantity,
                    0
                ),
                totalItems: filteredItems.reduce(
                    (total, item) => total + item.quantity,
                    0
                ),
            }
        }
        case "UPDATE_QUANTITY": {
           if(action.payload.quantity === 0) {
            return reducer(state, {
                type: "REMOVE_ITEM",
                payload: { id: action.payload.id },
            });
           }
           const updateQuantityItems = state.items.map((item) => 
        item.id === action.payload.id ? {...item, quantity: action.payload.quantity} : item);
           return {
            ...state,
            items: updateQuantityItems,
            totalAmount: updateQuantityItems.reduce(
                (total, item) => total + item.price * item.quantity,
                0
            ),
            totalAmount: updateQuantityItems.reduce(
                (total, item) => total + item.price * item.quantity,
                0
            ),
           }
        }
        case "CLEAR_CART":
            return initialState;

        default:
            return state;
    }
};

const ShoppingCrtWithReducer = () => {

    const [state, dispatch] = useReducer(reducer, initialState);

    const products = [
        { id: 1, name: "React Course", price: 49.99 },
        { id: 2, name: "Node JS Course", price: 89.99 },
        { id: 3, name: "JavaScript Bundle", price: 89.99 },
    ];

    return (
        <div>
            <h2>Products</h2>

            {products.map((product) => (
                <div key={product.id}>
                    <h3>
                        {product.name} - ${product.price}
                    </h3>

                    <button
                        onClick={() =>
                            dispatch({
                                type: "ADD_ITEM",
                                payload: product,
                            })
                        }
                    >
                        Add To Cart
                    </button>
                </div>
            ))}

            <div>
                <h2>Shopping Cart</h2>

                {state.items.length === 0 ? (
                    <p>Your cart is empty</p>
                ) : (
                    <div>
                        {state.items.map((item) => (
                            <div key={item.id}>
                                <p>
                                    {item.name} - ${item.price} × {item.quantity}
                                </p>
                                <button onClick={() => dispatch({
                                    type: "UPDATE_QUANTITY",
                                    payload: {id: item.id, quantity: item.quantity -1}
                                })} >-</button>
                                <button onClick={() => dispatch({
                                    type: "UPDATE_QUANTITY",
                                    payload: {id: item.id, quantity: item.quantity +1}
                                })} >+</button>
                                <button onClick={() => dispatch({
                                    type: "REMOVE_ITEM",
                                    payload: {id: item.id}
                                })}>Remove</button>
                            </div>
                        ))}
                    </div>
                )}

                <h3>Total items: {state.totalItems}</h3>

                <h3>
                    Total Amount: ${state.totalAmount.toFixed(2)}
                </h3>
                {
                    state.items.length > 0 && (
                        <button onClick={() => dispatch({ type: "CLEAR_CART"})}>
                            clear cart
                        </button>
                    )
                }
            </div>
        </div>
    );
};

export default ShoppingCrtWithReducer;

