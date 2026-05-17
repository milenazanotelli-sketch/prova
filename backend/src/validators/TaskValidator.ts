export interface ValidationResult {
  isValid: boolean;
  errors: string[];
}

export class TaskValidator {
  static validateCreate(data: any): ValidationResult {
    const errors: string[] = [];

    if (data.title === undefined || data.title === null) {
      errors.push('Title is required');
    } else if (typeof data.title !== 'string') {
      errors.push('Title must be a string');
    } else if (data.title.trim().length === 0) {
      errors.push('Title cannot be empty');
    } else if (data.title.length > 255) {
      errors.push('Title is too long (maximum 255 characters)');
    }

    if (data.description !== undefined && data.description !== null) {
      if (typeof data.description !== 'string') {
        errors.push('Description must be a string');
      } else if (data.description.length > 5000) {
        errors.push('Description is too long (maximum 5000 characters)');
      }
    }

    return { isValid: errors.length === 0, errors };
  }

  static validateUpdate(data: any): ValidationResult {
    const errors: string[] = [];

    if (data.title !== undefined) {
      if (typeof data.title !== 'string') {
        errors.push('Title must be a string');
      } else if (data.title.trim().length === 0) {
        errors.push('Title cannot be empty');
      } else if (data.title.length > 255) {
        errors.push('Title is too long (maximum 255 characters)');
      }
    }

    if (data.description !== undefined && data.description !== null) {
      if (typeof data.description !== 'string') {
        errors.push('Description must be a string');
      } else if (data.description.length > 5000) {
        errors.push('Description is too long (maximum 5000 characters)');
      }
    }

    return { isValid: errors.length === 0, errors };
  }
}
