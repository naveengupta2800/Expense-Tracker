(async () => {
  try {
    const payload = {
      firstName: 'Auto',
      lastName: 'Tester',
      email: `autotest_${Date.now()}@example.com`,
      phone: '9999999999',
      password: 'Password123'
    };

    const res = await fetch('http://localhost:5000/api/auth/register', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
    });

    const text = await res.text();
    console.log('status', res.status);
    console.log('body', text);
  } catch (err) {
    console.error('error', err);
  }
})();
