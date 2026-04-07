import { jsx as _jsx, jsxs as _jsxs, Fragment as _Fragment } from "react/jsx-runtime";
import "./App.css";
import Child from "./components/Child.tsx";
import Counter from "./components/counter.tsx";
import List from "./components/List.tsx";
import Form from "./components/Form.tsx";
import Card from "./components/Card.tsx";
const menu = [
    { id: 1, name: "Masala", price: 15 },
    { id: 2, name: "Ginger", price: 20 },
    { id: 3, name: "Lemon", price: 30 }
];
function App() {
    return (_jsx(_Fragment, { children: _jsxs("section", { id: "center", children: [_jsx(Child, { name: "headphones", price: 5000 }), _jsx(Counter, {}), _jsx(List, { item: menu }), _jsx(Form, { onSubmit: (order) => {
                        console.log("placed", order.name, order.cups);
                    } }), _jsx(Card, { title: "typescript", footer: _jsx("button", { children: "Order now" }) })] }) }));
}
export default App;
//# sourceMappingURL=App.js.map