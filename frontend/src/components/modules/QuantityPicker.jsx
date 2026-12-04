import { useState } from "react";

const MIN_QUANTITY = 1;

/**
 * Quantity selector, clamped to the available stock.
 *
 * Controlled component. Pass onChange when the parent needs to know the
 * selected quantity.
 */
function QuantityPicker({ max, onChange }) {
  const [quantity, setQuantity] = useState(MIN_QUANTITY);
  const isDisabled = max <= 0;

  function updateQuantity(nextQuantity) {
    const clamped = Math.min(Math.max(nextQuantity, MIN_QUANTITY), max);
    setQuantity(clamped);
    onChange?.(clamped);
  }

  return (
    <div className="quantity-picker">
      <span className="quantity-label" id="quantity-label">数量</span>

      <div className="quantity-controls" role="group" aria-labelledby="quantity-label">
        <button
          type="button"
          className="quantity-button"
          onClick={() => updateQuantity(quantity - 1)}
          disabled={isDisabled || quantity <= MIN_QUANTITY}
          aria-label="数量を減らす"
        >
          －
        </button>

        <output className="quantity-value" aria-live="polite">
          {isDisabled ? 0 : quantity}
        </output>

        <button
          type="button"
          className="quantity-button"
          onClick={() => updateQuantity(quantity + 1)}
          disabled={isDisabled || quantity >= max}
          aria-label="数量を増やす"
        >
          ＋
        </button>
      </div>
    </div>
  );
}

export default QuantityPicker;
