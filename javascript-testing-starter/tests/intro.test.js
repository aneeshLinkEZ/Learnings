import { describe, test, it, expect } from 'vitest';
import { max } from '../javascript-testing-starter/src/intro';
import { calculateAvg, calFactorial, fizzBuzz } from '../src/intro';

describe('max', () => {
    it('should return the first argument if it is greater than the second', () => {
        expect(max(5, 3)).toBe(5);
    })

    it('should return the second argument if it is greater than the first', () => {
        expect(max(3, 5)).toBe(5);
    })

    it('should return the first argument if it is equal to the second', () => {
        expect(max(2, 2)).toBe(2);
    })
});


describe('fizzBuzz', () => {
    it('It should return FizzBuzz', () => {
        expect(fizzBuzz(15)).toBe('FizzBuzz');
    })

    it('It should return Fizz', () => {
        expect(fizzBuzz(9)).toBe('Fizz');
    })

    it('It should return Buzz', () => {
        expect(fizzBuzz(10)).toBe('Buzz');
    })

    it('It should return 1', () => {
        expect(fizzBuzz(2)).toBe('2');
    })
});


describe('calculateAverage', () => {
    it('It should retun NaN if given an empty array', () => {
        expect(calculateAvg([])).toBe(NaN);
    })

    it('It should calculate avg of array of a single element', () => {
        expect(calculateAvg([5])).toBe(5);
    })

    it('It should calculate avg of array of a two element', () => {
        expect(calculateAvg([1, 5])).toBe(3);
    })

    it('It should calculate avg of array of a 5 element', () => {
        expect(calculateAvg([1,2,3,4,5])).toBe(3);
    })

});


// !0 = 1
// !1 = 1
// !2 = 2 x 1
// !3 = 3 x 2 x 1

describe('calculateFactorial', ()=>{
    it('calFactorial', ()=>{
        expect(calFactorial(0)).toBe(1);
    })

    it('calFactorial', ()=>{
        expect(calFactorial(1)).toBe(1);
    })

    it('calFactorial', ()=>{
        expect(calFactorial(2)).toBe(2);
    })

    it('calFactorial', ()=>{
        expect(calFactorial(3)).toBe(6);
    })

    it('calFactorial', ()=>{
        expect(calFactorial(4)).toBe(24);
    })

    it('calFactorial', ()=>{
        expect(calFactorial(-4)).toBeUndefined;
    })
});