export {};

type PaymentResult =
  | { status: 'success'; transactionId: string }
  | { status: 'failed'; reason: string };

function assertNever(x: never): never {
  throw new Error('Unhandled: ' + JSON.stringify(x));
}

function describePayment(result: PaymentResult): string {
  switch (result.status) {
    case 'success':
      return `Paid: ${result.transactionId}`;
    case 'failed':
      return `Failed: ${result.reason}`;
    default:
      return assertNever(result);
  }
}

console.log(describePayment({ status: 'success', transactionId: 'tx_1' }));
console.log(describePayment({ status: 'failed', reason: 'Card declined' }));
