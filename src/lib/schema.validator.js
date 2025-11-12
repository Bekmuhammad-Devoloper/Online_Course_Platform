import { CustomError } from './customError.js'

function schemeValidator(scheme, data) {
    const { error } = scheme.validate(data)
    if (error) {
        throw new CustomError(400, error.message);
    }
}

export { schemeValidator }