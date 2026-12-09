import { EventEmitter } from 'events';
import { z } from 'zod';

type EventMap = {
  'user.registered': { userId: string; email: string };
  'order.paid': { orderId: string; amount: number };
};

class TypedEventBus {
  private emitter = new EventEmitter();

  emit<K extends keyof EventMap>(event: K, payload: EventMap[K]) {
    this.emitter.emit(event, payload);
  }

  on<K extends keyof EventMap>(event: K, handler: (payload: EventMap[K]) => void) {
    this.emitter.on(event, handler);
  }
}

const bus = new TypedEventBus();

bus.on('order.paid', (payload) => console.log('Paid:', payload.orderId, payload.amount));

bus.emit('order.paid', { orderId: 'o1', amount: 50 });
// @ts-expect-error
bus.emit('order.paid', { orderId: 'o2', amount: '50' });

const orderPaidSchema = z.object({ orderId: z.string(), amount: z.number() });
const result = orderPaidSchema.safeParse(JSON.parse('{"orderId":"o3","amount":"20"}'));

if (result.success) {
  bus.emit('order.paid', result.data);
} else {
  console.log('Rejected:', result.error.issues[0].message);
}
