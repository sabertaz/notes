# Payment (/web/javascript/payment)

[Payment API](https://web.dev/life-of-a-payment-transaction):

```ts
async function doPaymentRequest() {
  try {
    // new PaymentRequest(paymentMethods, paymentDetails);
    const request = new PaymentRequest(
      [
        {
          supportedMethods: 'https://bobpay.xyz/pay',
        },
      ],
      {
        total: {
          label: 'total',
          amount: { value: '10', currency: 'USD' },
        },
      }
    )
    const response = await request.show()
    await validateResponse(response)
  } catch (err) {
    // AbortError, SecurityError
    console.error(err)
  }
}

async function validateResponse(response) {
  try {
    const errors = await checkAllValuesAreGood(response)

    if (errors.length) {
      await response.retry(errors)
      return validateResponse(response)
    }

    await response.complete('success')
  } catch (err) {
    // Something went wrong…
    await response.complete('fail')
  }
}

doPaymentRequest()
```

[![Web Payment Workflow](</notes/assets/web-payment-workflow-AJu3hgMg.webp>)](https://web.dev/setting-up-a-payment-method)