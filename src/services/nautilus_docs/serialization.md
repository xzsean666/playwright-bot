

# Serialization

The serialization subpackage groups all serialization components and serializer implementations.

Base classes are defined which can allow for other serialization implementations beside the built-in specification serializers.

### register\_serializable\_type(type cls: type, to\_dict: Callable\[\[Any\], dict\[str, Any\]\], from\_dict: Callable\[\[dict\[str, Any\]\], Any\]) → void

Register the given type with the global serialization type maps.

The type will also be registered as an external publishable type and will be published externally on the message bus unless also added to the MessageBusConfig.types\_filter.

*   **Parameters:**
    *   **cls** (_type_) – The type to register.
    *   **to\_dict** (_Callable_ _\[_ \*\[\*_Any_ _\]_ _,_ _dict_ \*\[\*_str_ _,_ _Any_ _\]_ _\]_) – The delegate to instantiate a dict of primitive types from an object.
    *   **from\_dict** (_Callable_ _\[_ \*\[\*_dict_ \*\[\*_str_ _,_ _Any_ _\]_ _\]_ _,_ _Any_ _\]_) – The delegate to instantiate an object from a dict of primitive types.
*   **Raises:**
    *   **TypeError** – If to\_dict or from\_dict are not of type Callable.
    *   **KeyError** – If type already registered with the global type maps.

## Class: MsgSpecSerializer

Bases: [`Serializer`](#nautilus_trader.serialization.base.Serializer)

MsgSpecSerializer(encoding, bool timestamps\_as\_str=False, bool timestamps\_as\_iso8601=False)

Provides a serializer for either the ‘MessagePack’ or ‘JSON’ specifications.

*   **Parameters:**
    *   **encoding** (_Callable_) – The msgspec encoding type.
    *   **timestamps\_as\_str** (_bool_ _,_ _default False_) – If the serializer converts uint64\_t timestamps to integer strings on serialization, and back to uint64\_t on deserialization.
    *   **timestamps\_as\_iso8601** (_bool_ _,_ _default False_) – If the serializer converts uint64\_t timestamps to ISO 8601 strings on serialization, and back to uint64\_t on deserialization.

#### deserialize(self, bytes obj\_bytes)

Deserialize the given MessagePack specification bytes to an object.

*   **Parameters:** **obj\_bytes** (_bytes_) – The object bytes to deserialize.
*   **Return type:** [Instrument](/docs/latest/api_reference/model/instruments#nautilus_trader.model.instruments.Instrument)
*   **Raises:** **RuntimeError** – If obj\_bytes cannot be deserialized.

#### serialize(self, obj) → bytes

Serialize the given object to MessagePack specification bytes.

*   **Parameters:** **obj** (_object_) – The object to serialize.
*   **Return type:** bytes
*   **Raises:** **RuntimeError** – If obj cannot be serialized.

#### timestamps\_as\_iso8601

If the serializer converts timestamp int64\_t to ISO 8601 strings.

*   **Returns:** bool

#### timestamps\_as\_str

If the serializer converts timestamp int64\_t to integer strings.

*   **Returns:** bool

## Class: Serializer

Bases: `object`

Serializer()

The base class for all serializers.

#### WARNING

This class should not be used directly, but through a concrete subclass.

#### deserialize(self, bytes obj\_bytes)

Abstract method (implement in subclass).

#### serialize(self, obj) → bytes

Abstract method (implement in subclass).

### register\_serializable\_type(type cls: type, to\_dict: Callable\[\[Any\], dict\[str, Any\]\], from\_dict: Callable\[\[dict\[str, Any\]\], Any\]) → void

Register the given type with the global serialization type maps.

The type will also be registered as an external publishable type and will be published externally on the message bus unless also added to the MessageBusConfig.types\_filter.

*   **Parameters:**
    *   **cls** (_type_) – The type to register.
    *   **to\_dict** (_Callable_ _\[_ \*\[\*_Any_ _\]_ _,_ _dict_ \*\[\*_str_ _,_ _Any_ _\]_ _\]_) – The delegate to instantiate a dict of primitive types from an object.
    *   **from\_dict** (_Callable_ _\[_ \*\[\*_dict_ \*\[\*_str_ _,_ _Any_ _\]_ _\]_ _,_ _Any_ _\]_) – The delegate to instantiate an object from a dict of primitive types.
*   **Raises:**
    *   **TypeError** – If to\_dict or from\_dict are not of type Callable.
    *   **KeyError** – If type already registered with the global type maps.

---

