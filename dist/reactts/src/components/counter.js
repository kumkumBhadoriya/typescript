import { jsxs as _jsxs, jsx as _jsx } from "react/jsx-runtime";
import { useState } from "react";
export default function Counter() {
    const [count, setCount] = useState(0);
    return (_jsxs("div", { children: [_jsxs("p", { children: ["Orders: ", count] }), _jsx("button", { onClick: () => setCount((c) => c + 1), children: "+" })] }));
}
//# sourceMappingURL=counter.js.map