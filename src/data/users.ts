/** Test data for the SauceDemo public demo accounts. */
export const PASSWORD = 'secret_sauce';

export const validUsers = [
  { username: 'standard_user', description: 'standard user' },
  { username: 'problem_user', description: 'problem user' },
  { username: 'performance_glitch_user', description: 'performance glitch user' },
] as const;

export const lockedOutUser = {
  username: 'locked_out_user',
  error: 'Epic sadface: Sorry, this user has been locked out.',
};

export const invalidLoginCases = [
  {
    description: 'wrong password',
    username: 'standard_user',
    password: 'not_the_password',
    error: 'Epic sadface: Username and password do not match any user in this service',
  },
  {
    description: 'empty username',
    username: '',
    password: PASSWORD,
    error: 'Epic sadface: Username is required',
  },
  {
    description: 'empty password',
    username: 'standard_user',
    password: '',
    error: 'Epic sadface: Password is required',
  },
] as const;
