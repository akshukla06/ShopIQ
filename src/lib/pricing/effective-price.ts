import { BankOffer, RetailerProductOffer } from '../types';

export function calculateEffectivePrice(
  displayedPrice: number,
  bankOffers: BankOffer[],
  couponDiscountAmount: number = 0,
  deliveryFee: number = 0,
  selectedCardIssuer?: string
): RetailerProductOffer['effectivePriceBreakdown'] {
  let appliedBankDiscount = 0;
  let bankNameUsed = '';
  const notes: string[] = [];

  // Filter or select highest applicable card offer
  const eligibleOffers = selectedCardIssuer
    ? bankOffers.filter((o) => o.bankName.toLowerCase() === selectedCardIssuer.toLowerCase())
    : bankOffers;

  if (eligibleOffers.length > 0) {
    // Pick highest discount offer
    const bestOffer = eligibleOffers.reduce((best, curr) => {
      let discount = curr.discountAmount;
      if (curr.discountPercentage && curr.maxDiscount) {
        discount = Math.min((displayedPrice * curr.discountPercentage) / 100, curr.maxDiscount);
      }
      return discount > best.amount ? { offer: curr, amount: discount } : best;
    }, { offer: eligibleOffers[0], amount: 0 });

    if (displayedPrice >= (bestOffer.offer.minTransactionAmount || 0)) {
      appliedBankDiscount = Math.round(bestOffer.amount);
      bankNameUsed = bestOffer.offer.bankName;
      notes.push(`Includes ₹${appliedBankDiscount.toLocaleString('en-IN')} instant discount with ${bankNameUsed} Card`);
    } else {
      notes.push(`Requires min transaction of ₹${bestOffer.offer.minTransactionAmount.toLocaleString('en-IN')} for ${bestOffer.offer.bankName} offer`);
    }
  }

  if (couponDiscountAmount > 0) {
    notes.push(`Includes ₹${couponDiscountAmount.toLocaleString('en-IN')} coupon discount`);
  }

  if (deliveryFee > 0) {
    notes.push(`₹${deliveryFee} delivery charge added`);
  } else {
    notes.push('Eligible for FREE Delivery');
  }

  const finalEffectivePrice = Math.max(0, displayedPrice - appliedBankDiscount - couponDiscountAmount + deliveryFee);

  return {
    basePrice: displayedPrice,
    appliedBankDiscount,
    bankName: bankNameUsed || undefined,
    couponDiscount: couponDiscountAmount,
    deliveryFee,
    finalEffectivePrice,
    notes,
  };
}
