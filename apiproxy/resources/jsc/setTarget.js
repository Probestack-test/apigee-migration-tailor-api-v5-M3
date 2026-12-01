var base = context.getVariable("target.url");
var path = context.getVariable("proxy.pathsuffix");

// fallback if path is empty
if (!path || path === "") {
    path = "/";
}

context.setVariable("target.url", base + path);