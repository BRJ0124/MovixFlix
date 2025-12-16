import { NextResponse } from 'next/server';
import { query } from '@/lib/db';
import { verifyToken } from '@/lib/auth';

export async function POST(request) {
  try {
    const authHeader = request.headers.get('authorization');
    if (!authHeader || !authHeader.startsWith('Bearer ')) {
      return NextResponse.json(
        { error: 'Unauthorized' },
        { status: 401 }
      );
    }

    const token = authHeader.substring(7);
    const decoded = verifyToken(token);

    if (!decoded) {
      return NextResponse.json(
        { error: 'Invalid token' },
        { status: 401 }
      );
    }

    const body = await request.json();
    const { plan_type, amount, payment_method } = body;

    // Calculate end date
    const startDate = new Date();
    const endDate = new Date();
    if (plan_type === 'monthly') {
      endDate.setMonth(endDate.getMonth() + 1);
    } else if (plan_type === 'yearly') {
      endDate.setFullYear(endDate.getFullYear() + 1);
    }

    // Create subscription (payment_method is optional, stored if column exists)
    try {
      await query(
        'INSERT INTO subscriptions (user_id, plan_type, start_date, end_date, amount, status, payment_method) VALUES (?, ?, ?, ?, ?, ?, ?)',
        [decoded.userId, plan_type, startDate, endDate, amount, 'active', payment_method || 'credit_card']
      );
    } catch (error) {
      // If payment_method column doesn't exist, insert without it
      if (error.code === 'ER_BAD_FIELD_ERROR') {
        await query(
          'INSERT INTO subscriptions (user_id, plan_type, start_date, end_date, amount, status) VALUES (?, ?, ?, ?, ?, ?)',
          [decoded.userId, plan_type, startDate, endDate, amount, 'active']
        );
      } else {
        throw error;
      }
    }

    // Update user premium status
    await query(
      'UPDATE users SET is_premium = TRUE WHERE id = ?',
      [decoded.userId]
    );

    return NextResponse.json({
      message: 'Subscription activated successfully'
    });

  } catch (error) {
    console.error('Subscription error:', error);
    return NextResponse.json(
      { error: 'Subscription failed' },
      { status: 500 }
    );
  }
}

export async function GET(request) {
  try {
    const authHeader = request.headers.get('authorization');
    if (!authHeader || !authHeader.startsWith('Bearer ')) {
      return NextResponse.json(
        { error: 'Unauthorized' },
        { status: 401 }
      );
    }

    const token = authHeader.substring(7);
    const decoded = verifyToken(token);

    if (!decoded) {
      return NextResponse.json(
        { error: 'Invalid token' },
        { status: 401 }
      );
    }

    const subscriptions = await query(
      'SELECT * FROM subscriptions WHERE user_id = ? ORDER BY created_at DESC',
      [decoded.userId]
    );

    return NextResponse.json({ subscriptions });

  } catch (error) {
    console.error('Subscription fetch error:', error);
    return NextResponse.json(
      { error: 'Failed to fetch subscriptions' },
      { status: 500 }
    );
  }
}





