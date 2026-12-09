#!/usr/bin/env bash
# Run after every deploy: bash scripts/check-live-seo.sh
fail=0
check () {
  # url, expected text in <title>
  t=$(curl -s "$1" | grep -o '<title>[^<]*' | sed 's/<title>//')
  if [[ "$t" == *"$2"* ]]; then
    echo "OK $1 -> $t"
  else
    echo "FAIL $1 -> $t (want: $2)"
    fail=1
  fi
}
check https://wowgutters.co.uk/ "Gutter Cleaning Birmingham"
check https://wowgutters.co.uk/gutter-cleaning-birmingham/ "by Area &amp; Postcode"
check https://wowgutters.co.uk/gutter-cleaning-calculator/ "Instant Price From £100"
check https://wowgutters.co.uk/gutter-cleaning-solihull/ "Gutter Cleaning Solihull"
curl -s https://wowgutters.co.uk/blog/gutter-cleaning-cost-guide/ | grep -q 'charges a fixed £100' \
  && echo "OK cost guide meta" || { echo "FAIL cost guide meta"; fail=1; }
exit $fail
