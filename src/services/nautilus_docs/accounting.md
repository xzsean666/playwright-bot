

# Accounting

The accounting subpackage defines both different account types and account management machinery.

There is also an ExchangeRateCalculator for calculating the exchange rate between FX and/or Crypto pairs. The AccountManager is mainly used from the Portfolio to manage accounting operations.

The AccountFactory supports customized account types for specific integrations. These custom account types can be registered with the factory and will then be instantiated when an AccountState event is received for that integration.

## Class: CashAccount

Bases: `Account`

CashAccount(AccountState event, bool calculate\_account\_state=False, bool allow\_borrowing=False)

Provides a cash account.

*   **Parameters:**
    *   **event** ([_AccountState_](/docs/latest/api_reference/model/events#nautilus_trader.model.events.AccountState)) – The initial account state event.
    *   **calculate\_account\_state** (_bool_ _,_ _optional_) – If the account state should be calculated from order fills.
    *   **allow\_borrowing** (_bool_ _,_ _optional_) – If borrowing is allowed (negative balances).
*   **Raises:** **ValueError** – If event.account\_type is not equal to `CASH`.

#### ACCOUNT\_TYPE _\= 1_

#### allow\_borrowing

If borrowing is allowed (negative balances).

*   **Returns:** bool

#### apply(self, AccountState event) → void

Apply the given account event to the account.

*   **Parameters:** **event** ([_AccountState_](/docs/latest/api_reference/model/events#nautilus_trader.model.events.AccountState)) – The account event to apply.
*   **Raises:**
    *   **ValueError** – If event.account\_type is not equal to self.type.
    *   **ValueError** – If event.account\_id is not equal to self.id.
    *   **ValueError** – If event.base\_currency is not equal to self.base\_currency.

#### WARNING

System method (not intended to be called by user code).

#### balance(self, Currency currency=None) → [AccountBalance](/docs/latest/api_reference/model/#nautilus_trader.model.AccountBalance)

Return the current account balance total.

For multi-currency accounts, specify the currency for the query.

*   **Parameters:** **currency** ([_Currency_](/docs/latest/api_reference/model/#nautilus_trader.model.Currency) _,_ _optional_) – The currency for the query. If `None` then will use the default currency (if set).
*   **Return type:** AccountBalance or `None`
*   **Raises:** **ValueError** – If currency is `None` and base\_currency is `None`.

#### WARNING

Returns `None` if there is no applicable information for the query, rather than Money of zero amount.

#### balance\_free(self, Currency currency=None) → [Money](/docs/latest/api_reference/model/#nautilus_trader.model.Money)

Return the account balance free.

For multi-currency accounts, specify the currency for the query.

*   **Parameters:** **currency** ([_Currency_](/docs/latest/api_reference/model/#nautilus_trader.model.Currency) _,_ _optional_) – The currency for the query. If `None` then will use the default currency (if set).
*   **Return type:** Money or `None`
*   **Raises:** **ValueError** – If currency is `None` and base\_currency is `None`.

#### WARNING

Returns `None` if there is no applicable information for the query, rather than Money of zero amount.

#### balance\_impact(self, Instrument instrument, Quantity quantity, Price price, OrderSide order\_side) → [Money](/docs/latest/api_reference/model/#nautilus_trader.model.Money)

#### balance\_locked(self, Currency currency=None) → [Money](/docs/latest/api_reference/model/#nautilus_trader.model.Money)

Return the account balance locked.

For multi-currency accounts, specify the currency for the query.

*   **Parameters:** **currency** ([_Currency_](/docs/latest/api_reference/model/#nautilus_trader.model.Currency) _,_ _optional_) – The currency for the query. If `None` then will use the default currency (if set).
*   **Return type:** Money or `None`
*   **Raises:** **ValueError** – If currency is `None` and base\_currency is `None`.

#### WARNING

Returns `None` if there is no applicable information for the query, rather than Money of zero amount.

#### balance\_total(self, Currency currency=None) → [Money](/docs/latest/api_reference/model/#nautilus_trader.model.Money)

Return the current account balance total.

For multi-currency accounts, specify the currency for the query.

*   **Parameters:** **currency** ([_Currency_](/docs/latest/api_reference/model/#nautilus_trader.model.Currency) _,_ _optional_) – The currency for the query. If `None` then will use the default currency (if set).
*   **Return type:** Money or `None`
*   **Raises:** **ValueError** – If currency is `None` and base\_currency is `None`.

#### WARNING

Returns `None` if there is no applicable information for the query, rather than Money of zero amount.

#### balances(self) → dict

Return the account balances totals.

*   **Return type:** dict\[[Currency](/docs/latest/api_reference/model/#nautilus_trader.model.Currency), [Money](/docs/latest/api_reference/model/#nautilus_trader.model.Money)\]

#### balances\_free(self) → dict

Return the account balances free.

*   **Return type:** dict\[[Currency](/docs/latest/api_reference/model/#nautilus_trader.model.Currency), [Money](/docs/latest/api_reference/model/#nautilus_trader.model.Money)\]

#### balances\_locked(self) → dict

Return the account balances locked.

*   **Return type:** dict\[[Currency](/docs/latest/api_reference/model/#nautilus_trader.model.Currency), [Money](/docs/latest/api_reference/model/#nautilus_trader.model.Money)\]

#### balances\_total(self) → dict

Return the account balances totals.

*   **Return type:** dict\[[Currency](/docs/latest/api_reference/model/#nautilus_trader.model.Currency), [Money](/docs/latest/api_reference/model/#nautilus_trader.model.Money)\]

#### base\_currency

The accounts base currency (`None` for multi-currency accounts).

*   **Returns:** Currency or `None`

#### calculate\_account\_state

If the accounts state should be calculated by Nautilus.

*   **Returns:** bool

#### calculate\_balance\_locked(self, Instrument instrument, OrderSide side, Quantity quantity, Price price, bool use\_quote\_for\_inverse=False) → [Money](/docs/latest/api_reference/model/#nautilus_trader.model.Money)

Calculate the locked balance.

Result will be in quote currency for standard instruments, or base currency for inverse instruments.

*   **Parameters:**
    *   **instrument** ([_Instrument_](/docs/latest/api_reference/model/instruments#nautilus_trader.model.instruments.Instrument)) – The instrument for the calculation.
    *   **side** (OrderSide {`BUY`, `SELL`}) – The order side.
    *   **quantity** ([_Quantity_](/docs/latest/api_reference/model/#nautilus_trader.model.Quantity)) – The order quantity.
    *   **price** ([_Price_](/docs/latest/api_reference/model/#nautilus_trader.model.Price)) – The order price.
    *   **use\_quote\_for\_inverse** (_bool_) – If inverse instrument calculations use quote currency (instead of base).
*   **Return type:** [Money](/docs/latest/api_reference/model/#nautilus_trader.model.Money)

#### calculate\_commission(self, Instrument instrument, Quantity last\_qty, Price last\_px, LiquiditySide liquidity\_side, bool use\_quote\_for\_inverse=False) → [Money](/docs/latest/api_reference/model/#nautilus_trader.model.Money)

Calculate the commission generated from a transaction with the given parameters.

Result will be in quote currency for standard instruments, or base currency for inverse instruments.

*   **Parameters:**
    *   **instrument** ([_Instrument_](/docs/latest/api_reference/model/instruments#nautilus_trader.model.instruments.Instrument)) – The instrument for the calculation.
    *   **last\_qty** ([_Quantity_](/docs/latest/api_reference/model/#nautilus_trader.model.Quantity)) – The transaction quantity.
    *   **last\_px** ([_Price_](/docs/latest/api_reference/model/#nautilus_trader.model.Price)) – The transaction price.
    *   **liquidity\_side** (LiquiditySide {`MAKER`, `TAKER`}) – The liquidity side for the transaction.
    *   **use\_quote\_for\_inverse** (_bool_) – If inverse instrument calculations use quote currency (instead of base).
*   **Return type:** [Money](/docs/latest/api_reference/model/#nautilus_trader.model.Money)
*   **Raises:** **ValueError** – If liquidity\_side is `NO_LIQUIDITY_SIDE`.

#### calculate\_pnls(self, Instrument instrument, OrderFilled fill, Position position: Position | None = None) → list

Return the calculated PnL.

The calculation does not include any commissions.

*   **Parameters:**
    *   **instrument** ([_Instrument_](/docs/latest/api_reference/model/instruments#nautilus_trader.model.instruments.Instrument)) – The instrument for the calculation.
    *   **fill** ([_OrderFilled_](/docs/latest/api_reference/model/events#nautilus_trader.model.events.OrderFilled)) – The fill for the calculation.
    *   **position** ([_Position_](/docs/latest/api_reference/model/#nautilus_trader.model.Position) _,_ _optional_) – The position for the calculation (can be None).
*   **Return type:** list\[[Money](/docs/latest/api_reference/model/#nautilus_trader.model.Money)\]

#### clear\_balance\_locked(self, InstrumentId instrument\_id) → void

Clear the balance locked for the given instrument ID.

*   **Parameters:** **instrument\_id** ([_InstrumentId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.InstrumentId)) – The instrument for the locked balance to clear.

#### commission(self, Currency currency) → [Money](/docs/latest/api_reference/model/#nautilus_trader.model.Money)

Return the total commissions for the given currency.

*   **Parameters:** **currency** ([_Currency_](/docs/latest/api_reference/model/#nautilus_trader.model.Currency)) – The currency for the commission.
*   **Return type:** Money or `None`

#### commissions(self) → dict

Return the total commissions for the account.

#### currencies(self) → list

Return the account currencies.

*   **Return type:** list\[[Currency](/docs/latest/api_reference/model/#nautilus_trader.model.Currency)\]

#### event\_count

Return the count of events.

*   **Return type:** int

#### events

Return all events received by the account.

*   **Return type:** list\[[AccountState](/docs/latest/api_reference/model/events#nautilus_trader.model.events.AccountState)\]

### _static_ from\_dict(dict values)

#### id

The accounts ID.

*   **Returns:** AccountId

#### is\_cash\_account

If the account is a type of `CASH` account.

#### is\_margin\_account

If the account is a type of `MARGIN` account.

#### is\_unleveraged(self, InstrumentId instrument\_id) → bool

#### last\_event

Return the accounts last state event.

*   **Return type:** [AccountState](/docs/latest/api_reference/model/events#nautilus_trader.model.events.AccountState)

#### purge\_account\_events(self, uint64\_t ts\_now, uint64\_t lookback\_secs=0) → void

Purge all account state events which are outside the lookback window.

Guaranteed to retain at least the latest event.

*   **Parameters:**
    *   **ts\_now** (_uint64\_t_) – The current UNIX timestamp (nanoseconds).
    *   **lookback\_secs** (_uint64\_t_ _,_ _default 0_) – The purge lookback window (seconds) from when the account state event occurred. Only events which are outside the lookback window will be purged. A value of 0 means purge all account state events.

#### starting\_balances(self) → dict

Return the account starting balances.

*   **Return type:** dict\[[Currency](/docs/latest/api_reference/model/#nautilus_trader.model.Currency), [Money](/docs/latest/api_reference/model/#nautilus_trader.model.Money)\]

### _static_ to\_dict(CashAccount obj)

#### type

The accounts type.

*   **Returns:** AccountType

#### update\_balance\_locked(self, InstrumentId instrument\_id, Money locked) → void

Update the balance locked for the given instrument ID.

*   **Parameters:**
    *   **instrument\_id** ([_InstrumentId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.InstrumentId)) – The instrument ID for the update.
    *   **locked** ([_Money_](/docs/latest/api_reference/model/#nautilus_trader.model.Money)) – The locked balance for the instrument.
*   **Raises:** **ValueError** – If margin\_init is negative (< 0).

#### WARNING

System method (not intended to be called by user code).

#### update\_balances(self, list balances) → void

Update the account balances.

There is no guarantee that every account currency is included in the given balances, therefore we only update included balances.

*   **Parameters:** **balances** (_list_ _\[_[_AccountBalance_](/docs/latest/api_reference/model/#nautilus_trader.model.AccountBalance) _\]_) – The balances for the update.
*   **Raises:**
    *   **ValueError** – If balances is empty.
    *   **AccountBalanceNegative** – If borrowing is not allowed and balance is negative.

#### update\_commissions(self, Money commission) → void

Update the commissions.

Can be negative which represents credited commission.

*   **Parameters:** **commission** ([_Money_](/docs/latest/api_reference/model/#nautilus_trader.model.Money)) – The commission to update with.

#### WARNING

System method (not intended to be called by user code).

## Class: MarginAccount

Bases: `Account`

MarginAccount(AccountState event, bool calculate\_account\_state=False)

Provides a margin account.

*   **Parameters:**
    *   **event** ([_AccountState_](/docs/latest/api_reference/model/events#nautilus_trader.model.events.AccountState)) – The initial account state event.
    *   **calculate\_account\_state** (_bool_ _,_ _optional_) – If the account state should be calculated from order fills.
*   **Raises:** **ValueError** – If event.account\_type is not equal to `MARGIN`.

#### apply(self, AccountState event) → void

Apply the given account event to the account.

*   **Parameters:** **event** ([_AccountState_](/docs/latest/api_reference/model/events#nautilus_trader.model.events.AccountState)) – The account event to apply.
*   **Raises:**
    *   **ValueError** – If event.account\_type is not equal to self.type.
    *   **ValueError** – If event.account\_id is not equal to self.id.
    *   **ValueError** – If event.base\_currency is not equal to self.base\_currency.

#### WARNING

System method (not intended to be called by user code).

#### balance(self, Currency currency=None) → [AccountBalance](/docs/latest/api_reference/model/#nautilus_trader.model.AccountBalance)

Return the current account balance total.

For multi-currency accounts, specify the currency for the query.

*   **Parameters:** **currency** ([_Currency_](/docs/latest/api_reference/model/#nautilus_trader.model.Currency) _,_ _optional_) – The currency for the query. If `None` then will use the default currency (if set).
*   **Return type:** AccountBalance or `None`
*   **Raises:** **ValueError** – If currency is `None` and base\_currency is `None`.

#### WARNING

Returns `None` if there is no applicable information for the query, rather than Money of zero amount.

#### balance\_free(self, Currency currency=None) → [Money](/docs/latest/api_reference/model/#nautilus_trader.model.Money)

Return the account balance free.

For multi-currency accounts, specify the currency for the query.

*   **Parameters:** **currency** ([_Currency_](/docs/latest/api_reference/model/#nautilus_trader.model.Currency) _,_ _optional_) – The currency for the query. If `None` then will use the default currency (if set).
*   **Return type:** Money or `None`
*   **Raises:** **ValueError** – If currency is `None` and base\_currency is `None`.

#### WARNING

Returns `None` if there is no applicable information for the query, rather than Money of zero amount.

#### balance\_impact(self, Instrument instrument, Quantity quantity, Price price, OrderSide order\_side) → [Money](/docs/latest/api_reference/model/#nautilus_trader.model.Money)

#### balance\_locked(self, Currency currency=None) → [Money](/docs/latest/api_reference/model/#nautilus_trader.model.Money)

Return the account balance locked.

For multi-currency accounts, specify the currency for the query.

*   **Parameters:** **currency** ([_Currency_](/docs/latest/api_reference/model/#nautilus_trader.model.Currency) _,_ _optional_) – The currency for the query. If `None` then will use the default currency (if set).
*   **Return type:** Money or `None`
*   **Raises:** **ValueError** – If currency is `None` and base\_currency is `None`.

#### WARNING

Returns `None` if there is no applicable information for the query, rather than Money of zero amount.

#### balance\_total(self, Currency currency=None) → [Money](/docs/latest/api_reference/model/#nautilus_trader.model.Money)

Return the current account balance total.

For multi-currency accounts, specify the currency for the query.

*   **Parameters:** **currency** ([_Currency_](/docs/latest/api_reference/model/#nautilus_trader.model.Currency) _,_ _optional_) – The currency for the query. If `None` then will use the default currency (if set).
*   **Return type:** Money or `None`
*   **Raises:** **ValueError** – If currency is `None` and base\_currency is `None`.

#### WARNING

Returns `None` if there is no applicable information for the query, rather than Money of zero amount.

#### balances(self) → dict

Return the account balances totals.

*   **Return type:** dict\[[Currency](/docs/latest/api_reference/model/#nautilus_trader.model.Currency), [Money](/docs/latest/api_reference/model/#nautilus_trader.model.Money)\]

#### balances\_free(self) → dict

Return the account balances free.

*   **Return type:** dict\[[Currency](/docs/latest/api_reference/model/#nautilus_trader.model.Currency), [Money](/docs/latest/api_reference/model/#nautilus_trader.model.Money)\]

#### balances\_locked(self) → dict

Return the account balances locked.

*   **Return type:** dict\[[Currency](/docs/latest/api_reference/model/#nautilus_trader.model.Currency), [Money](/docs/latest/api_reference/model/#nautilus_trader.model.Money)\]

#### balances\_total(self) → dict

Return the account balances totals.

*   **Return type:** dict\[[Currency](/docs/latest/api_reference/model/#nautilus_trader.model.Currency), [Money](/docs/latest/api_reference/model/#nautilus_trader.model.Money)\]

#### base\_currency

The accounts base currency (`None` for multi-currency accounts).

*   **Returns:** Currency or `None`

#### calculate\_account\_state

If the accounts state should be calculated by Nautilus.

*   **Returns:** bool

#### calculate\_commission(self, Instrument instrument, Quantity last\_qty, Price last\_px, LiquiditySide liquidity\_side, bool use\_quote\_for\_inverse=False) → [Money](/docs/latest/api_reference/model/#nautilus_trader.model.Money)

Calculate the commission generated from a transaction with the given parameters.

Result will be in quote currency for standard instruments, or base currency for inverse instruments.

*   **Parameters:**
    *   **instrument** ([_Instrument_](/docs/latest/api_reference/model/instruments#nautilus_trader.model.instruments.Instrument)) – The instrument for the calculation.
    *   **last\_qty** ([_Quantity_](/docs/latest/api_reference/model/#nautilus_trader.model.Quantity)) – The transaction quantity.
    *   **last\_px** ([_Price_](/docs/latest/api_reference/model/#nautilus_trader.model.Price)) – The transaction price.
    *   **liquidity\_side** (LiquiditySide {`MAKER`, `TAKER`}) – The liquidity side for the transaction.
    *   **use\_quote\_for\_inverse** (_bool_) – If inverse instrument calculations use quote currency (instead of base).
*   **Return type:** [Money](/docs/latest/api_reference/model/#nautilus_trader.model.Money)
*   **Raises:** **ValueError** – If liquidity\_side is `NO_LIQUIDITY_SIDE`.

#### calculate\_margin\_init(self, Instrument instrument, Quantity quantity, Price price, bool use\_quote\_for\_inverse=False) → [Money](/docs/latest/api_reference/model/#nautilus_trader.model.Money)

Calculate the initial (order) margin.

Result will be in quote currency for standard instruments, or base currency for inverse instruments.

*   **Parameters:**
    *   **instrument** ([_Instrument_](/docs/latest/api_reference/model/instruments#nautilus_trader.model.instruments.Instrument)) – The instrument for the calculation.
    *   **quantity** ([_Quantity_](/docs/latest/api_reference/model/#nautilus_trader.model.Quantity)) – The order quantity.
    *   **price** ([_Price_](/docs/latest/api_reference/model/#nautilus_trader.model.Price)) – The order price.
    *   **use\_quote\_for\_inverse** (_bool_) – If inverse instrument calculations use quote currency (instead of base).
*   **Return type:** [Money](/docs/latest/api_reference/model/#nautilus_trader.model.Money)

#### calculate\_margin\_maint(self, Instrument instrument, PositionSide side, Quantity quantity, Price price, bool use\_quote\_for\_inverse=False) → [Money](/docs/latest/api_reference/model/#nautilus_trader.model.Money)

Calculate the maintenance (position) margin.

Result will be in quote currency for standard instruments, or base currency for inverse instruments.

*   **Parameters:**
    *   **instrument** ([_Instrument_](/docs/latest/api_reference/model/instruments#nautilus_trader.model.instruments.Instrument)) – The instrument for the calculation.
    *   **side** (PositionSide {`LONG`, `SHORT`}) – The currency position side.
    *   **quantity** ([_Quantity_](/docs/latest/api_reference/model/#nautilus_trader.model.Quantity)) – The currency position quantity.
    *   **price** ([_Price_](/docs/latest/api_reference/model/#nautilus_trader.model.Price)) – The positions current price.
    *   **use\_quote\_for\_inverse** (_bool_) – If inverse instrument calculations use quote currency (instead of base).
*   **Return type:** [Money](/docs/latest/api_reference/model/#nautilus_trader.model.Money)

#### calculate\_pnls(self, Instrument instrument, OrderFilled fill, Position position: Position | None = None) → list

Return the calculated PnL.

The calculation does not include any commissions.

*   **Parameters:**
    *   **instrument** ([_Instrument_](/docs/latest/api_reference/model/instruments#nautilus_trader.model.instruments.Instrument)) – The instrument for the calculation.
    *   **fill** ([_OrderFilled_](/docs/latest/api_reference/model/events#nautilus_trader.model.events.OrderFilled)) – The fill for the calculation.
    *   **position** ([_Position_](/docs/latest/api_reference/model/#nautilus_trader.model.Position) _,_ _optional_) – The position for the calculation.
*   **Return type:** list\[[Money](/docs/latest/api_reference/model/#nautilus_trader.model.Money)\]

#### clear\_margin(self, InstrumentId instrument\_id) → void

Clear the maintenance (position) margins for the given instrument ID.

*   **Parameters:** **instrument\_id** ([_InstrumentId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.InstrumentId)) – The instrument for the maintenance margin to clear.

#### WARNING

System method (not intended to be called by user code).

#### clear\_margin\_init(self, InstrumentId instrument\_id) → void

Clear the initial (order) margins for the given instrument ID.

*   **Parameters:** **instrument\_id** ([_InstrumentId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.InstrumentId)) – The instrument for the initial margin to clear.

#### WARNING

System method (not intended to be called by user code).

#### clear\_margin\_maint(self, InstrumentId instrument\_id) → void

Clear the maintenance (position) margins for the given instrument ID.

*   **Parameters:** **instrument\_id** ([_InstrumentId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.InstrumentId)) – The instrument for the maintenance margin to clear.

#### WARNING

System method (not intended to be called by user code).

#### commission(self, Currency currency) → [Money](/docs/latest/api_reference/model/#nautilus_trader.model.Money)

Return the total commissions for the given currency.

*   **Parameters:** **currency** ([_Currency_](/docs/latest/api_reference/model/#nautilus_trader.model.Currency)) – The currency for the commission.
*   **Return type:** Money or `None`

#### commissions(self) → dict

Return the total commissions for the account.

#### currencies(self) → list

Return the account currencies.

*   **Return type:** list\[[Currency](/docs/latest/api_reference/model/#nautilus_trader.model.Currency)\]

#### default\_leverage

The accounts default leverage setting.

*   **Returns:** Decimal

#### event\_count

Return the count of events.

*   **Return type:** int

#### events

Return all events received by the account.

*   **Return type:** list\[[AccountState](/docs/latest/api_reference/model/events#nautilus_trader.model.events.AccountState)\]

### _static_ from\_dict(dict values)

#### id

The accounts ID.

*   **Returns:** AccountId

#### is\_cash\_account

If the account is a type of `CASH` account.

#### is\_margin\_account

If the account is a type of `MARGIN` account.

#### is\_unleveraged(self, InstrumentId instrument\_id) → bool

#### last\_event

Return the accounts last state event.

*   **Return type:** [AccountState](/docs/latest/api_reference/model/events#nautilus_trader.model.events.AccountState)

#### leverage(self, InstrumentId instrument\_id)

Return the leverage for the given instrument (if found).

*   **Parameters:** **instrument\_id** ([_InstrumentId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.InstrumentId)) – The instrument ID for the leverage.
*   **Return type:** Decimal or `None`

#### leverages(self) → dict

Return the account leverages.

*   **Return type:** dict\[[InstrumentId](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.InstrumentId), Decimal\]

#### margin(self, InstrumentId instrument\_id) → [MarginBalance](/docs/latest/api_reference/model/#nautilus_trader.model.MarginBalance)

Return the current margin balance.

*   **Parameters:** **instrument\_id** ([_InstrumentId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.InstrumentId)) – The instrument ID for the query.
*   **Return type:** MarginBalance or `None`

#### WARNING

Returns `None` if there is no applicable information for the query, rather than MarginBalance with zero amounts.

#### margin\_init(self, InstrumentId instrument\_id) → [Money](/docs/latest/api_reference/model/#nautilus_trader.model.Money)

Return the current initial (order) margin.

*   **Parameters:** **instrument\_id** ([_InstrumentId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.InstrumentId)) – The instrument ID for the query.
*   **Return type:** Money or `None`

#### WARNING

Returns `None` if there is no applicable information for the query, rather than Money of zero amount.

#### margin\_maint(self, InstrumentId instrument\_id) → [Money](/docs/latest/api_reference/model/#nautilus_trader.model.Money)

Return the current maintenance (position) margin.

*   **Parameters:** **instrument\_id** ([_InstrumentId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.InstrumentId)) – The instrument ID for the query.
*   **Return type:** Money or `None`

#### WARNING

Returns `None` if there is no applicable information for the query, rather than Money of zero amount.

#### margins(self) → dict

Return the initial (order) margins for the account.

*   **Return type:** dict\[[InstrumentId](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.InstrumentId), [Money](/docs/latest/api_reference/model/#nautilus_trader.model.Money)\]

#### margins\_init(self) → dict

Return the initial (order) margins for the account.

*   **Return type:** dict\[[InstrumentId](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.InstrumentId), [Money](/docs/latest/api_reference/model/#nautilus_trader.model.Money)\]

#### margins\_maint(self) → dict

Return the maintenance (position) margins for the account.

*   **Return type:** dict\[[InstrumentId](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.InstrumentId), [Money](/docs/latest/api_reference/model/#nautilus_trader.model.Money)\]

#### purge\_account\_events(self, uint64\_t ts\_now, uint64\_t lookback\_secs=0) → void

Purge all account state events which are outside the lookback window.

Guaranteed to retain at least the latest event.

*   **Parameters:**
    *   **ts\_now** (_uint64\_t_) – The current UNIX timestamp (nanoseconds).
    *   **lookback\_secs** (_uint64\_t_ _,_ _default 0_) – The purge lookback window (seconds) from when the account state event occurred. Only events which are outside the lookback window will be purged. A value of 0 means purge all account state events.

#### set\_default\_leverage(self, leverage: Decimal) → void

Set the default leverage for the account (if not specified by instrument).

*   **Parameters:** **leverage** (_Decimal_) – The default leverage value
*   **Returns:**
    *   _TypeError_ – If leverage is not of type Decimal.
    *   _ValueError_ – If leverage is not >= 1.

#### set\_leverage(self, InstrumentId instrument\_id, leverage: Decimal) → void

Set the leverage for the given instrument.

*   **Parameters:**
    *   **instrument\_id** ([_InstrumentId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.InstrumentId)) – The instrument for the leverage.
    *   **leverage** (_Decimal_) – The leverage value
*   **Returns:**
    *   _TypeError_ – If leverage is not of type Decimal.
    *   _ValueError_ – If leverage is not >= 1.

#### set\_margin\_model(self, MarginModel margin\_model) → void

Set the margin calculation model for the account.

*   **Parameters:** **margin\_model** ([_MarginModel_](/docs/latest/api_reference/backtest#nautilus_trader.backtest.models.MarginModel)) – The margin model to use for calculations.

#### starting\_balances(self) → dict

Return the account starting balances.

*   **Return type:** dict\[[Currency](/docs/latest/api_reference/model/#nautilus_trader.model.Currency), [Money](/docs/latest/api_reference/model/#nautilus_trader.model.Money)\]

### _static_ to\_dict(MarginAccount obj)

#### type

The accounts type.

*   **Returns:** AccountType

#### update\_balances(self, list balances) → void

Update the account balances.

There is no guarantee that every account currency is included in the given balances, therefore we only update included balances.

*   **Parameters:** **balances** (_list_ _\[_[_AccountBalance_](/docs/latest/api_reference/model/#nautilus_trader.model.AccountBalance) _\]_) – The balances for the update.
*   **Raises:**
    *   **ValueError** – If balances is empty.
    *   **AccountBalanceNegative** – If account type is `CASH`, and balance is negative.

#### update\_commissions(self, Money commission) → void

Update the commissions.

Can be negative which represents credited commission.

*   **Parameters:** **commission** ([_Money_](/docs/latest/api_reference/model/#nautilus_trader.model.Money)) – The commission to update with.

#### WARNING

System method (not intended to be called by user code).

#### update\_margin(self, MarginBalance margin) → void

Update the margin balance.

*   **Parameters:** **margin** ([_MarginBalance_](/docs/latest/api_reference/model/#nautilus_trader.model.MarginBalance))

#### WARNING

System method (not intended to be called by user code).

#### update\_margin\_init(self, InstrumentId instrument\_id, Money margin\_init) → void

Update the initial (order) margin.

*   **Parameters:**
    *   **instrument\_id** ([_InstrumentId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.InstrumentId)) – The instrument ID for the update.
    *   **margin\_init** ([_Money_](/docs/latest/api_reference/model/#nautilus_trader.model.Money)) – The current initial (order) margin for the instrument.
*   **Raises:** **ValueError** – If margin\_init is negative (< 0).

#### WARNING

System method (not intended to be called by user code).

#### update\_margin\_maint(self, InstrumentId instrument\_id, Money margin\_maint) → void

Update the maintenance (position) margin.

*   **Parameters:**
    *   **instrument\_id** ([_InstrumentId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.InstrumentId)) – The instrument ID for the update.
    *   **margin\_maint** ([_Money_](/docs/latest/api_reference/model/#nautilus_trader.model.Money)) – The current maintenance (position) margin for the instrument.
*   **Raises:** **ValueError** – If margin\_maint is negative (< 0).

#### WARNING

System method (not intended to be called by user code).

## Class: RolloverInterestCalculator

Bases: `object`

RolloverInterestCalculator(data: pd.DataFrame)

Provides rollover interest rate calculations.

If rate\_data\_csv\_path is empty then will default to the included short-term interest rate data csv (data since 1956).

*   **Parameters:** **data** (_str_) – The short term interest rate data.

#### calc\_overnight\_rate(self, InstrumentId instrument\_id, date date)

Return the rollover interest rate between the given base currency and quote currency.

*   **Parameters:**
    *   **instrument\_id** ([_InstrumentId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.InstrumentId)) – The forex instrument ID for the calculation.
    *   **date** (_date_) – The date for the overnight rate.
*   **Return type:** Decimal
*   **Raises:** **ValueError** – If instrument\_id.symbol length is not in range \[6, 7\].

#### get\_rate\_data(self)

Return the short-term interest rate dataframe.

*   **Return type:** pd.DataFrame

## Class: AccountFactory

Bases: `object`

Provides a factory for creating different account types.

### _static_ create(AccountState event) → Account

Create an account based on the events account type.

*   **Parameters:** **event** ([_AccountState_](/docs/latest/api_reference/model/events#nautilus_trader.model.events.AccountState)) – The account state event for the creation.
*   **Return type:** Account

### _static_ deregister\_cash\_borrowing(str issuer)

Deregister cash borrowing for the given issuer.

This is primarily intended for test cleanup to prevent global state leakage.

*   **Parameters:** **issuer** (_str_) – The issuer to deregister.

### _static_ register\_account\_type(str issuer, type account\_cls)

Register the given custom account type for the issuer.

*   **Parameters:**
    *   **issuer** (_str_) – The issuer for the account.
    *   **account\_cls** (_type_) – The custom account type.
*   **Raises:** **KeyError** – If issuer has already registered a custom account type.

### _static_ register\_calculated\_account(str issuer)

Register for account state of the given issuer to be calculated from order fills.

*   **Parameters:** **issuer** (_str_) – The issuer for the account.
*   **Raises:** **KeyError** – If an issuer has already been registered for the issuer.

### _static_ register\_cash\_borrowing(str issuer)

Register for cash accounts of the given issuer to allow borrowing (negative balances).

*   **Parameters:** **issuer** (_str_) – The issuer for the account.
*   **Raises:** **KeyError** – If cash borrowing has already been registered for the issuer.

## Class: AccountsManager

Bases: `object`

AccountsManager(CacheFacade cache, Logger logger, Clock clock) -> None

Provides account management functionality.

*   **Parameters:**
    *   **cache** ([_CacheFacade_](/docs/latest/api_reference/cache#nautilus_trader.cache.base.CacheFacade)) – The read-only cache for the manager.
    *   **logger** ([_Logger_](/docs/latest/api_reference/common#nautilus_trader.common.component.Logger)) – The logger for the manager.
    *   **clock** ([_Clock_](/docs/latest/api_reference/common#nautilus_trader.common.component.Clock)) – The clock for the manager.

#### generate\_account\_state(self, Account account, uint64\_t ts\_event) → [AccountState](/docs/latest/api_reference/model/events#nautilus_trader.model.events.AccountState)

Generate a new account state event for the given account.

*   **Parameters:**
    *   **account** (_Account_) – The account for the state event.
    *   **ts\_event** (_uint64\_t_) – The UNIX timestamp (nanoseconds) when the event occurred.
*   **Return type:** [AccountState](/docs/latest/api_reference/model/events#nautilus_trader.model.events.AccountState)

#### update\_balances(self, Account account, Instrument instrument, OrderFilled fill) → void

Update the account balances based on the fill event.

*   **Parameters:**
    *   **account** (_Account_) – The account to update.
    *   **instrument** ([_Instrument_](/docs/latest/api_reference/model/instruments#nautilus_trader.model.instruments.Instrument)) – The instrument for the update.
    *   **fill** ([_OrderFilled_](/docs/latest/api_reference/model/events#nautilus_trader.model.events.OrderFilled)) – The order filled event for the update
*   **Raises:** **AccountBalanceNegative** – If account type is `CASH` and a balance becomes negative.

#### update\_orders(self, Account account, Instrument instrument, list orders\_open, uint64\_t ts\_event) → bool

Update the account states based on the given orders.

*   **Parameters:**
    *   **account** ([_MarginAccount_](#nautilus_trader.accounting.accounts.margin.MarginAccount)) – The account to update.
    *   **instrument** ([_Instrument_](/docs/latest/api_reference/model/instruments#nautilus_trader.model.instruments.Instrument)) – The instrument for the update.
    *   **orders\_open** (_list_ _\[_[_Order_](/docs/latest/api_reference/model/orders#nautilus_trader.model.orders.Order) _\]_) – The open orders for the update.
    *   **ts\_event** (_uint64\_t_) – UNIX timestamp (nanoseconds) when the account event occurred.
*   **Returns:** The result of the account operation.
*   **Return type:** bool

#### update\_positions(self, MarginAccount account, Instrument instrument, list positions\_open, uint64\_t ts\_event) → bool

Update the maintenance (position) margin.

Will return `None` if operation fails.

*   **Parameters:**
    *   **account** (_Account_) – The account to update.
    *   **instrument** ([_Instrument_](/docs/latest/api_reference/model/instruments#nautilus_trader.model.instruments.Instrument)) – The instrument for the update.
    *   **positions\_open** (_list_ _\[_[_Position_](/docs/latest/api_reference/model/#nautilus_trader.model.Position) _\]_) – The open positions for the update.
    *   **ts\_event** (_uint64\_t_) – UNIX timestamp (nanoseconds) when the account event occurred.
*   **Returns:** The result of the account operation.
*   **Return type:** bool

---

