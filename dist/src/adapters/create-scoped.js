/**
 * Return a child logger scoped to `module`, or the root when omitted.
 */
export function createScopedLogger(root, module) {
    if (module === undefined || module === "") {
        return root;
    }
    return root.child({ module });
}
//# sourceMappingURL=create-scoped.js.map