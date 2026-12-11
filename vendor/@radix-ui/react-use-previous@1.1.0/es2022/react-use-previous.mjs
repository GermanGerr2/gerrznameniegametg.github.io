/* esm.sh - @radix-ui/react-use-previous@1.1.0 */
import*as t from"../../../react@18.3.1/es2022/react.mjs";function u(r){let e=t.useRef({value:r,previous:r});return t.useMemo(()=>(e.current.value!==r&&(e.current.previous=e.current.value,e.current.value=r),e.current.previous),[r])}export{u as usePrevious};
//# sourceMappingURL=react-use-previous.mjs.map