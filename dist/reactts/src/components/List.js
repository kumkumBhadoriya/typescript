import { jsx as _jsx } from "react/jsx-runtime";
import Child from "./Child.tsx";
export default function List({ item }) {
    return (_jsx("div", { children: item.map((info) => (_jsx(Child, { name: info.name, price: info.price }, info.id))) }));
}
//# sourceMappingURL=List.js.map