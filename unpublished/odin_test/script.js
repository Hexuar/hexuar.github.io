let memory;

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