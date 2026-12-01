import { QuestionDefinition, QuestionnaireAnswers, ValidationErrors } from '../types';

/**
 * Checks whether an optional free-text input looks like it might contain sensitive
 * banking/credential patterns (e.g. long digit sequences like card/account numbers).
 */
export function containsPotentialSensitiveDigits(value: string): boolean {
  const digitsOnly = value.replace(/[\s-]/g, '');
  return /\d{9,}/.test(digitsOnly);
}

/**
 * Validates all visible questions for the selected incident.
 * Returns a map of questionId -> translation key for error messages.
 */
export function validateQuestionnaire(
  questions: QuestionDefinition[],
  answers: QuestionnaireAnswers
): ValidationErrors {
  const errors: ValidationErrors = {};

  for (const q of questions) {
    const rawValue = answers[q.id] ?? '';
    const trimmed = rawValue.trim();

    if (q.required && !trimmed) {
      errors[q.id] = 'validation.required';
      continue;
    }

    if (q.type === 'text' && trimmed.length > 0) {
      if (trimmed.length > 160) {
        errors[q.id] = 'validation.tooLong';
      } else if (containsPotentialSensitiveDigits(trimmed)) {
        errors[q.id] = 'validation.noSensitiveNumbers';
      }
    }
  }

  return errors;
}

/**
 * Counts how many required questions have non-empty answers.
 */
export function getRequiredProgress(
  questions: QuestionDefinition[],
  answers: QuestionnaireAnswers
): { answered: number; total: number; percent: number } {
  const required = questions.filter((q) => q.required);
  if (required.length === 0) {
    return { answered: 0, total: 0, percent: 100 };
  }
  const answered = required.filter((q) => Boolean((answers[q.id] ?? '').trim())).length;
  const percent = Math.round((answered / required.length) * 100);
  return { answered, total: required.length, percent };
}
