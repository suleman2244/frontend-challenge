/**
 * Wraps an API handler function with standardized error handling.
 * Captures any errors during execution and throws a friendly 503 Service Unavailable error.
 * 
 * @param {Function} handler - The async function to execute
 * @returns {Promise<any>} The result of the handler
 */
export const withSafeErrorHandling = async (handler) => {
    try {
        return await handler();
    } catch (error) {
        console.error('[API Error]:', error);

        // Return a standardized error that doesn't leak implementation details
        throw createError({
            statusCode: 503,
            statusMessage: 'Service Unavailable',
            message: 'This feature is currently unavailable. Please try again later.'
        });
    }
};
