

# Core

The core subpackage groups core constants, functions and low-level components used throughout the framework.

The main focus here is on efficiency and re-usability as this forms the base layer of the entire framework. Message passing is a core design philosophy and the base massage types are contained here.

A generic FiniteStateMachine operates with C-level enums, ensuring correct state transitions for both domain entities and more complex components.

## Class: UUID4

Bases: `object`

UUID4()

Represents a Universally Unique Identifier (UUID) version 4 based on a 128-bit label as specified in RFC 4122.

### _static_ from\_str(str value) → [UUID4](#nautilus_trader.core.UUID4)

Create a new UUID4 from the given string value.

*   **Parameters:** **value** (_str_) – The UUID value.
*   **Return type:** [UUID4](#nautilus_trader.core.UUID4)
*   **Raises:** **ValueError** – If value is not a valid UUID version 4 RFC 4122 string.

#### value

str

*   **Type:** UUID4.value

## Class: Command

Bases: `object`

Command(UUID4 command\_id, uint64\_t ts\_init, UUID4 correlation\_id=None)

The base class for all command messages.

*   **Parameters:**
    *   **command\_id** ([_UUID4_](#nautilus_trader.core.UUID4)) – The command ID.
    *   **ts\_init** (_uint64\_t_) – UNIX timestamp (nanoseconds) when the object was initialized.
    *   **correlation\_id** ([_UUID4_](#nautilus_trader.core.UUID4) _,_ _optional_) – The correlation ID. If provided, this command is correlated to another command or request.

#### WARNING

This class should not be used directly, but through a concrete subclass.

#### correlation\_id

The command correlation ID.

*   **Returns:** UUID4 or `None`

#### id

The command message ID.

*   **Returns:** UUID4

#### ts\_init

UNIX timestamp (nanoseconds) when the object was initialized.

*   **Returns:** uint64\_t

## Class: Data

Bases: `object`

The abstract base class for all data.

#### WARNING

This class should not be used directly, but through a concrete subclass.

### _classmethod_ fully\_qualified\_name(cls) → str

Return the fully qualified name for the Data class.

*   **Return type:** str

### _classmethod_ is\_signal(cls, str name='') → bool

Determine if the current class is a signal type, optionally checking for a specific signal name.

*   **Parameters:** **name** (_str_ _,_ _optional_) – The specific signal name to check. If name not provided or if an empty string is passed, the method checks whether the class name indicates a general signal type. If name is provided, the method checks if the class name corresponds to that specific signal.
*   **Returns:** True if the class name matches the signal type or the specific signal name, otherwise False.
*   **Return type:** bool

#### ts\_event

int

UNIX timestamp (nanoseconds) when the data event occurred.

*   **Return type:** int
*   **Type:** Data.ts\_event

#### ts\_init

int

UNIX timestamp (nanoseconds) when the instance was created.

*   **Return type:** int
*   **Type:** Data.ts\_init

## Class: Document

Bases: `object`

Document(UUID4 document\_id, uint64\_t ts\_init)

The base class for all document messages.

*   **Parameters:**
    *   **document\_id** ([_UUID4_](#nautilus_trader.core.UUID4)) – The command ID.
    *   **ts\_init** (_uint64\_t_) – UNIX timestamp (nanoseconds) when the object was initialized.

#### WARNING

This class should not be used directly, but through a concrete subclass.

#### id

The document message ID.

*   **Returns:** UUID4

#### ts\_init

UNIX timestamp (nanoseconds) when the object was initialized.

*   **Returns:** uint64\_t

## Class: Event

Bases: `object`

The abstract base class for all event messages.

#### WARNING

This class should not be used directly, but through a concrete subclass.

#### id

UUID4

The event message identifier.

*   **Return type:** [UUID4](#nautilus_trader.core.UUID4)
*   **Type:** Event.id

#### ts\_event

int

UNIX timestamp (nanoseconds) when the event occurred.

*   **Return type:** int
*   **Type:** Event.ts\_event

#### ts\_init

int

UNIX timestamp (nanoseconds) when the object was initialized.

*   **Return type:** int
*   **Type:** Event.ts\_init

## Class: Request

Bases: `object`

Request(callback: Callable\[\[Any\], None\] | None, UUID4 request\_id, uint64\_t ts\_init, UUID4 correlation\_id=None)

The base class for all request messages.

*   **Parameters:**
    *   **callback** (_Callable_ _\[_ \*\[\*_Any_ _\]_ _,_ _None_ _\]_) – The delegate to call with the response.
    *   **request\_id** ([_UUID4_](#nautilus_trader.core.UUID4)) – The request ID.
    *   **ts\_init** (_uint64\_t_) – UNIX timestamp (nanoseconds) when the object was initialized.
    *   **correlation\_id** ([_UUID4_](#nautilus_trader.core.UUID4) _,_ _optional_) – The correlation ID. If provided, this request is correlated to another request.

#### WARNING

This class should not be used directly, but through a concrete subclass.

#### callback

The callback for the response.

*   **Returns:** Callable

#### correlation\_id

The request correlation ID.

*   **Returns:** UUID4 or `None`

#### id

The request message ID.

*   **Returns:** UUID4

#### ts\_init

UNIX timestamp (nanoseconds) when the object was initialized.

*   **Returns:** uint64\_t

## Class: Response

Bases: `object`

Response(UUID4 correlation\_id, UUID4 response\_id, uint64\_t ts\_init)

The base class for all response messages.

*   **Parameters:**
    *   **correlation\_id** ([_UUID4_](#nautilus_trader.core.UUID4)) – The correlation ID.
    *   **response\_id** ([_UUID4_](#nautilus_trader.core.UUID4)) – The response ID.
    *   **ts\_init** (_uint64\_t_) – UNIX timestamp (nanoseconds) when the object was initialized.

#### WARNING

This class should not be used directly, but through a concrete subclass.

#### correlation\_id

The response correlation ID.

*   **Returns:** UUID4

#### id

The response message ID.

*   **Returns:** UUID4

#### ts\_init

UNIX timestamp (nanoseconds) when the object was initialized.

*   **Returns:** uint64\_t

## Datetime

This module provides efficient functions for performing standard datetime related operations.

Functions include awareness/tz checks and conversions, as well as ISO 8601 (RFC 3339) conversion.

### as\_utc\_index(data: pd.DataFrame)

Ensure the given data has a DateTimeIndex which is tz-aware UTC.

*   **Parameters:** **data** (_pd.Series_ _or_ _pd.DataFrame._) – The object to ensure is UTC.
*   **Return type:** pd.Series, pd.DataFrame or `None`

### as\_utc\_timestamp(datetime dt) → datetime

Ensure the given timestamp is tz-aware UTC.

*   **Parameters:** **dt** (_datetime_) – The timestamp to check.
*   **Return type:** datetime

### dt\_to\_unix\_nanos(dt: pd.Timestamp)

Return the UNIX timestamp (nanoseconds) from the given datetime (UTC).

*   **Parameters:** **dt** (_pd.Timestamp_ _|_ _str_ _|_ _int_) – The datetime to convert.
*   **Return type:** uint64\_t

#### WARNING

This function expects a pandas Timestamp as standard Python datetime objects are only accurate to 1 microsecond (μs).

### ensure\_pydatetime\_utc(timestamp: pd.Timestamp) → dt.datetime | None

Convert an optional `pandas.Timestamp` to a timezone-aware `datetime` in UTC.

The underlying Python `datetime` type only supports microsecond precision. When the provided `timestamp` contains non-zero nanoseconds these **cannot** be represented and are therefore truncated to microseconds before the conversion takes place. This avoids the “Discarding nonzero nanoseconds in conversion” `UserWarning` raised by pandas when calling `Timestamp.to_pydatetime()`.

*   **Parameters:** **timestamp** (_pd.Timestamp_ _,_ _optional_) – The timestamp to convert. If `None` the function immediately returns `None`.
*   **Returns:** The converted timestamp with tz-info set to `UTC` or `None` if the input was `None`.
*   **Return type:** datetime.datetime | None

### format\_iso8601(datetime dt, bool nanos\_precision=True) → str

Format the given datetime as an ISO 8601 (RFC 3339) specification string.

*   **Parameters:**
    *   **dt** (_pd.Timestamp_) – The datetime to format.
    *   **nanos\_precision** (_bool_ _,_ _default True_) – If True, use nanosecond precision. If False, use millisecond precision.
*   **Return type:** str

### format\_optional\_iso8601(datetime dt, bool nanos\_precision=True) → str

Format the given optional datetime as an ISO 8601 (RFC 3339) specification string.

If value is None then will return the string “None”.

*   **Parameters:**
    *   **dt** (_pd.Timestamp_ _,_ _optional_) – The datetime to format.
    *   **nanos\_precision** (_bool_ _,_ _default True_) – If True, use nanosecond precision. If False, use millisecond precision.
*   **Return type:** str

### is\_datetime\_utc(datetime dt) → bool

Return a value indicating whether the given timestamp is timezone aware UTC.

*   **Parameters:** **dt** (_datetime_) – The datetime to check.
*   **Returns:** True if timezone aware UTC, else False.
*   **Return type:** bool

### is\_tz\_aware(time\_object) → bool

Return a value indicating whether the given object is timezone aware.

*   **Parameters:** **time\_object** (_datetime_ _,_ _pd.Timestamp_ _,_ _pd.Series_ _,_ _pd.DataFrame_) – The time object to check.
*   **Returns:** True if timezone aware, else False.
*   **Return type:** bool

### is\_tz\_naive(time\_object) → bool

Return a value indicating whether the given object is timezone naive.

*   **Parameters:** **time\_object** (_datetime_ _,_ _pd.Timestamp_ _,_ _pd.DataFrame_) – The time object to check.
*   **Returns:** True if object timezone naive, else False.
*   **Return type:** bool

### max\_date(date1: pd.Timestamp | str | int | None = None, date2: str | int | None = None) → pd.Timestamp | None

Return the maximum date as a datetime (UTC).

*   **Parameters:**
    *   **date1** (_pd.Timestamp_ _|_ _str_ _|_ _int_ _|_ _None_ _,_ _optional_) – The first date to compare. Can be a string, integer (timestamp), or None. Default is None.
    *   **date2** (_pd.Timestamp_ _|_ _str_ _|_ _int_ _|_ _None_ _,_ _optional_) – The second date to compare. Can be a string, integer (timestamp), or None. Default is None.
*   **Returns:** The maximum date, or None if both input dates are None.
*   **Return type:** pd.Timestamp | None

### maybe\_dt\_to\_unix\_nanos(dt: pd.Timestamp)

Return the UNIX timestamp (nanoseconds) from the given datetime, or `None`.

If dt is `None`, then will return `None`.

*   **Parameters:** **dt** (_pd.Timestamp_ _,_ _optional_) – The datetime to convert.
*   **Return type:** int64 or `None`

#### WARNING

If the input is not `None` then this function expects a pandas Timestamp as standard Python datetime objects are only accurate to 1 microsecond (μs).

### maybe\_unix\_nanos\_to\_dt(nanos)

Return the datetime (UTC) from the given UNIX timestamp (nanoseconds), or `None`.

If nanos is `None`, then will return `None`.

*   **Parameters:** **nanos** (_int_ _,_ _optional_) – The UNIX timestamp (nanoseconds) to convert.
*   **Return type:** pd.Timestamp or `None`

### min\_date(date1: pd.Timestamp | str | int | None = None, date2: str | int | None = None) → pd.Timestamp | None

Return the minimum date as a datetime (UTC).

*   **Parameters:**
    *   **date1** (_pd.Timestamp_ _|_ _str_ _|_ _int_ _|_ _None_ _,_ _optional_) – The first date to compare. Can be a string, integer (timestamp), or None. Default is None.
    *   **date2** (_pd.Timestamp_ _|_ _str_ _|_ _int_ _|_ _None_ _,_ _optional_) – The second date to compare. Can be a string, integer (timestamp), or None. Default is None.
*   **Returns:** The minimum date, or None if both input dates are None.
*   **Return type:** pd.Timestamp | None

### time\_object\_to\_dt(time\_object) → datetime

Return the datetime (UTC) from the given UNIX timestamp as integer (nanoseconds), string or pd.Timestamp.

*   **Parameters:** **time\_object** (_pd.Timestamp_ _|_ _str_ _|_ _int_ _|_ _None_) – The time object to convert.
*   **Returns:** Returns None if the input is None.
*   **Return type:** pd.Timestamp or `None`

### unix\_nanos\_to\_dt(uint64\_t nanos)

Return the datetime (UTC) from the given UNIX timestamp (nanoseconds).

*   **Parameters:** **nanos** (_uint64\_t_) – The UNIX timestamp (nanoseconds) to convert.
*   **Return type:** pd.Timestamp

### unix\_nanos\_to\_iso8601(uint64\_t unix\_nanos, bool nanos\_precision=True) → str

Convert the given unix\_nanos to an ISO 8601 (RFC 3339) format string.

*   **Parameters:**
    *   **unix\_nanos** (_int_) – The UNIX timestamp (nanoseconds) to be converted.
    *   **nanos\_precision** (_bool_ _,_ _default True_) – If True, use nanosecond precision. If False, use millisecond precision.
*   **Return type:** str

## Finite-State Machine (FSM)

Defines a generic Finite-State Machine (FSM).

The FSM operates with a state-transition table of tuples and C-level enums. The intended use case is to ensure correct state transitions, as well as holding a deterministic state value.

## Class: FiniteStateMachine

Bases: `object`

FiniteStateMachine(dict state\_transition\_table, int initial\_state, trigger\_parser: Callable\[\[int\], str\] = str, state\_parser: Callable\[\[int\], str\] = str)

Provides a generic finite state machine.

*   **Parameters:**
    *   **state\_transition\_table** (_dict_ _of_ _tuples and states_) – The state-transition table for the FSM consisting of a tuple of starting state and trigger as keys, and resulting states as values.
    *   **initial\_state** (_int / C Enum_) – The initial state for the FSM.
    *   **trigger\_parser** (_Callable_ _\[_ \*\[\*_int_ _\]_ _,_ _str_ _\]_ _,_ _optional_) – The trigger parser needed to convert C Enum ints into strings. If `None` then will just print the integer.
    *   **state\_parser** (_Callable_ _\[_ \*\[\*_int_ _\]_ _,_ _str_ _\]_ _,_ _optional_) – The state parser needed to convert C Enum ints into strings. If `None` then will just print the integer.
*   **Raises:**
    *   **ValueError** – If state\_transition\_table is empty.
    *   **ValueError** – If state\_transition\_table key not tuple.
    *   **ValueError** – If trigger\_parser not of type Callable or `None`.
    *   **ValueError** – If state\_parser not of type Callable or `None`.

#### state

The current state of the FSM.

*   **Returns:** int / C Enum

#### state\_string

str

Return the current state as a string.

*   **Return type:** str
*   **Type:** FiniteStateMachine.state\_string

#### trigger(self, int trigger) → void

Process the FSM with the given trigger. The trigger must be valid for the FSMs current state.

*   **Parameters:** **trigger** (_int / C Enum_) – The trigger to combine with the current state providing the key for the transition table lookup.
*   **Raises:** [**InvalidStateTrigger**](#nautilus_trader.core.fsm.InvalidStateTrigger) – If the state and trigger combination is not found in the transition table.

### _exception_ InvalidStateTrigger

Bases: `Exception`

Represents an invalid trigger for the current state.

#### add\_note(object,)

Exception.add\_note(note) – add a note to the exception

#### args

#### with\_traceback(object,)

Exception.with\_traceback(tb) – set self._\_traceback_\_ to tb and return self.

## Message

## Class: Command

Bases: `object`

Command(UUID4 command\_id, uint64\_t ts\_init, UUID4 correlation\_id=None)

The base class for all command messages.

*   **Parameters:**
    *   **command\_id** ([_UUID4_](#nautilus_trader.core.UUID4)) – The command ID.
    *   **ts\_init** (_uint64\_t_) – UNIX timestamp (nanoseconds) when the object was initialized.
    *   **correlation\_id** ([_UUID4_](#nautilus_trader.core.UUID4) _,_ _optional_) – The correlation ID. If provided, this command is correlated to another command or request.

#### WARNING

This class should not be used directly, but through a concrete subclass.

#### correlation\_id

The command correlation ID.

*   **Returns:** UUID4 or `None`

#### id

The command message ID.

*   **Returns:** UUID4

#### ts\_init

UNIX timestamp (nanoseconds) when the object was initialized.

*   **Returns:** uint64\_t

## Class: Document

Bases: `object`

Document(UUID4 document\_id, uint64\_t ts\_init)

The base class for all document messages.

*   **Parameters:**
    *   **document\_id** ([_UUID4_](#nautilus_trader.core.UUID4)) – The command ID.
    *   **ts\_init** (_uint64\_t_) – UNIX timestamp (nanoseconds) when the object was initialized.

#### WARNING

This class should not be used directly, but through a concrete subclass.

#### id

The document message ID.

*   **Returns:** UUID4

#### ts\_init

UNIX timestamp (nanoseconds) when the object was initialized.

*   **Returns:** uint64\_t

## Class: Event

Bases: `object`

The abstract base class for all event messages.

#### WARNING

This class should not be used directly, but through a concrete subclass.

#### id

UUID4

The event message identifier.

*   **Return type:** [UUID4](#nautilus_trader.core.UUID4)
*   **Type:** Event.id

#### ts\_event

int

UNIX timestamp (nanoseconds) when the event occurred.

*   **Return type:** int
*   **Type:** Event.ts\_event

#### ts\_init

int

UNIX timestamp (nanoseconds) when the object was initialized.

*   **Return type:** int
*   **Type:** Event.ts\_init

## Class: Request

Bases: `object`

Request(callback: Callable\[\[Any\], None\] | None, UUID4 request\_id, uint64\_t ts\_init, UUID4 correlation\_id=None)

The base class for all request messages.

*   **Parameters:**
    *   **callback** (_Callable_ _\[_ \*\[\*_Any_ _\]_ _,_ _None_ _\]_) – The delegate to call with the response.
    *   **request\_id** ([_UUID4_](#nautilus_trader.core.UUID4)) – The request ID.
    *   **ts\_init** (_uint64\_t_) – UNIX timestamp (nanoseconds) when the object was initialized.
    *   **correlation\_id** ([_UUID4_](#nautilus_trader.core.UUID4) _,_ _optional_) – The correlation ID. If provided, this request is correlated to another request.

#### WARNING

This class should not be used directly, but through a concrete subclass.

#### callback

The callback for the response.

*   **Returns:** Callable

#### correlation\_id

The request correlation ID.

*   **Returns:** UUID4 or `None`

#### id

The request message ID.

*   **Returns:** UUID4

#### ts\_init

UNIX timestamp (nanoseconds) when the object was initialized.

*   **Returns:** uint64\_t

## Class: Response

Bases: `object`

Response(UUID4 correlation\_id, UUID4 response\_id, uint64\_t ts\_init)

The base class for all response messages.

*   **Parameters:**
    *   **correlation\_id** ([_UUID4_](#nautilus_trader.core.UUID4)) – The correlation ID.
    *   **response\_id** ([_UUID4_](#nautilus_trader.core.UUID4)) – The response ID.
    *   **ts\_init** (_uint64\_t_) – UNIX timestamp (nanoseconds) when the object was initialized.

#### WARNING

This class should not be used directly, but through a concrete subclass.

#### correlation\_id

The response correlation ID.

*   **Returns:** UUID4

#### id

The response message ID.

*   **Returns:** UUID4

#### ts\_init

UNIX timestamp (nanoseconds) when the object was initialized.

*   **Returns:** uint64\_t

## Stats

### basis\_points\_as\_percentage(double basis\_points) → double

Return the given basis points expressed as a percentage where 100% = 1.0.

*   **Parameters:** **basis\_points** (_double_) – The basis points to convert to percentage.
*   **Return type:** double

### fast\_mad(ndarray values) → double

Return the mean absolute deviation from the given values.

*   **Parameters:** **values** (_numpy.ndarray_) – The array for the calculation.
*   **Return type:** double

### fast\_mad\_with\_mean(ndarray values, double mean) → double

Return the mean absolute deviation from the given values and mean.

*   **Parameters:**
    *   **values** (_numpy.ndarray_) – The array for the calculation.
    *   **mean** (_double_) – The pre-calculated mean of the given values.
*   **Return type:** double

### fast\_mean(ndarray values) → double

Return the average value for numpy.ndarray values.

*   **Parameters:** **values** (_numpy.ndarray_) – The array to evaluate.
*   **Return type:** double

### fast\_mean\_iterated(ndarray values, double next\_value, double current\_value, int expected\_length, bool drop\_left=True) → double

Return the calculated average from the given inputs.

*   **Parameters:**
    *   **values** (_list_ \*\[\*_double_ _\]_) – The values for the calculation.
    *   **next\_value** (_double_) – The next input value for the average.
    *   **current\_value** (_double_) – The current value for the average.
    *   **expected\_length** (_int_) – The expected length of the inputs.
    *   **drop\_left** (_bool_) – If the value to be dropped should be from the left side of the inputs (index 0).
*   **Return type:** double

### fast\_std(ndarray values) → double

Return the standard deviation from the given values.

*   **Parameters:** **values** (_numpy.ndarray_) – The array for the calculation.
*   **Return type:** double

### fast\_std\_with\_mean(ndarray values, double mean) → double

Return the standard deviation from the given values and mean.

*   **Parameters:**
    *   **values** (_numpy.ndarray_) – The array for the calculation.
    *   **mean** (_double_) – The pre-calculated mean of the given values.
*   **Return type:** double

## UUID

## Class: UUID4

Bases: `object`

UUID4()

Represents a Universally Unique Identifier (UUID) version 4 based on a 128-bit label as specified in RFC 4122.

### _static_ from\_str(str value) → [UUID4](#nautilus_trader.core.uuid.UUID4)

Create a new UUID4 from the given string value.

*   **Parameters:** **value** (_str_) – The UUID value.
*   **Return type:** [UUID4](#nautilus_trader.core.uuid.UUID4)
*   **Raises:** **ValueError** – If value is not a valid UUID version 4 RFC 4122 string.

#### value

str

*   **Type:** UUID4.value

---

