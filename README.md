## When doing new build dont forget about npx react-native-version -b

# How to build IOS?

on M1:
arch -x86_64 pod install

# when trying to archive there may be next errors:

## Signing errors

Stripe and google pods sometimes dont automatically connect to the developer team and show the next error:
`Signing for "GoogleSignIn-GoogleSignIn" requires a development team. Select a development team in the Signing & Capabilities editor.`
to fix it you just need to change all error pods team from None to Infiniteopen (currently)

## Time uint8 Time.h error

Sometimes there is a error with uint8. You just need to change line number 33 to this:
`(TARGET_OS_IPHONE && (__IPHONE_OS_VERSION_MIN_REQUIRED < __IPHONE_13_0))`

## Error with STPApplePayContext.swift

you just need to remove this `as pkDidSelectShippingMethodSignature`
watch for () ;)
