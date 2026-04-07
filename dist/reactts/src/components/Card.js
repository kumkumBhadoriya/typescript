import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
export default function Card({ title, children, footer }) {
    return (_jsxs("div", { children: [_jsx("h2", { children: title }), _jsx("div", { children: children }), footer && _jsx("footer", { children: footer })] }));
}
//# sourceMappingURL=Card.js.map