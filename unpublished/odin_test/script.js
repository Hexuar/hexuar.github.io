let memory;

function GetString(ptr, len) {
    const bytes = new Uint8Array(memory.buffer, ptr, len);
    const text = new TextDecoder("utf-8").decode(bytes);
    return text;
}

const imports = {
    odin_env: {
        write() { },
        rand_bytes() { },
        sin: Math.sin,
        cos: Math.cos
    },

    js_env: {
        log_string(ptr, len) {
            console.log(GetString(ptr, len));
        },
        fill(style, len, layer) {
            Fill(GetString(style, len), layer);
        },
        fill_circle(x, y, radius, style, len, layer) {
            FillCircle(Vec2(x, y), radius, GetString(style, len), layer);
        },
    }
};

(async () => {
    const { instance } = await WebAssembly.instantiateStreaming(
        fetch("app.wasm"),
        imports,
    );

    memory = instance.exports.memory;
    let data = instance.exports.init();

    Update = function(deltaTime) {
        instance.exports.run(deltaTime, data);
    }
})()